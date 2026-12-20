---
titulo: "N+1 queries: o gargalo invisível"
resumo: "Por que a API roda lisa no teste e fica lenta em produção, e como resolver com select_related e prefetch_related."
data: 2026-12-20
tags: ["django", "sql", "performance", "backend"]
---

Sua API roda lisa no teste e fica lenta em produção? Pode ser o **N+1**. É um dos problemas de performance mais comuns em sistemas com banco de dados, e um dos mais fáceis de passar batido, porque **o código parece inocente**.

## O problema

N+1 queries acontece quando o código faz **1 consulta** para listar os registros e depois **mais 1 consulta para cada item** da lista, só para buscar um dado relacionado.

Exemplo: listar 100 pedidos e mostrar o cliente de cada um.

```python
for pedido in Pedido.objects.all():     # 1 query
    print(pedido.cliente.nome)          # +1 query por pedido
```

Resultado: 1 consulta dos pedidos + 100 dos clientes = **101 consultas** no banco. O ORM esconde isso: `pedido.cliente` parece um simples atributo, mas por baixo ele vai ao banco.

## Por que passa despercebido

- Com **10 registros no banco local**, são 11 queries e tudo parece rápido.
- Com **10 mil em produção**, são mais de 10 mil queries, e a tela trava.
- Cada query é rápida sozinha. O problema é a **soma** das idas e voltas ao banco.

## A solução: escolha pela relação

O Django oferece duas ferramentas. A escolha depende do tipo da relação.

### `select_related`: cada pedido tem UM cliente

Use em chave estrangeira e relação um-para-um. Ele faz um **JOIN** e traz tudo em **1 query**.

```python
pedidos = Pedido.objects.select_related("cliente")

for pedido in pedidos:
    print(pedido.cliente.nome)    # sem query extra
```

### `prefetch_related`: o cliente tem VÁRIOS pedidos

Use em relações um-para-muitos e muitos-para-muitos. Ele faz **2 queries** e junta os resultados em memória.

```python
clientes = Cliente.objects.prefetch_related("pedidos")

for cliente in clientes:
    print(cliente.pedidos.all())  # já carregado, sem query extra
```

Quando precisar filtrar o que é carregado, use o objeto `Prefetch`:

```python
from django.db.models import Prefetch

clientes = Cliente.objects.prefetch_related(
    Prefetch("pedidos", queryset=Pedido.objects.filter(status="pago"))
)
```

## Como detectar

Não confie no olho: **meça**.

- **`assertNumQueries` nos testes:** trava o número de queries e falha se alguém reintroduzir o problema.

```python
def test_lista_de_pedidos_usa_uma_query(self):
    with self.assertNumQueries(1):
        self.client.get("/pedidos/")
```

- **Django Debug Toolbar:** mostra todas as queries de cada tela, repetidas e com o tempo gasto.
- **`connection.queries`:** com `DEBUG=True`, lista o que foi executado, útil para um diagnóstico rápido.
- **Logs de queries lentas** do próprio banco, para pegar o problema em produção.

## Detalhes que fazem diferença

- **Serializers também escondem N+1.** No Django REST Framework, um campo aninhado como `cliente.nome` dispara uma query por item. Ajuste o `queryset` da view com `select_related`/`prefetch_related`.
- **Teste com volume.** Um teste com 2 registros nunca mostra o problema. Crie 20 ou 50 e conte as queries.
- **Não exagere.** `select_related` em tudo traz colunas que você não usa. Carregue o que a tela precisa.
- **Em Java é igual.** No Spring Data JPA, o mesmo problema aparece com relações `LAZY`. A saída equivalente é o `JOIN FETCH` ou o `@EntityGraph`.
- **Um índice não resolve o N+1.** Cada query pode até ser rápida, mas o número de viagens ao banco continua o mesmo.

> **Resumo:** se a lista faz uma consulta por item, a conta cresce com os dados. Use `select_related` para um-para-um, `prefetch_related` para um-para-muitos e trave o número de queries nos testes.

Quando o volume cresce, vale também pensar em tirar trabalho pesado do caminho da requisição. Veja o post sobre [Fila ou Pub/Sub](../pubsub-vs-fila/).
