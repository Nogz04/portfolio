---
titulo: "Feature flag: lançar sem medo"
resumo: "Como ligar e desligar uma função em produção sem novo deploy, liberando aos poucos e voltando atrás em segundos."
data: 2026-12-20
tags: ["entrega", "deploy", "backend"]
---

Você já subiu uma funcionalidade nova e ficou com medo de quebrar a produção? Em muitos times, **subir o código e lançar a função são a mesma coisa**: o deploy sai e todo mundo já vê a novidade. Se der errado, a saída é correr para fazer outro deploy, com a produção pegando fogo.

## O problema

Pense neste fluxo:

1. Você termina uma tela nova e faz o deploy na sexta à tarde.
2. **100% dos usuários** passam a usar a versão nova no mesmo minuto.
3. Aparece um bug que só acontece com dados reais.
4. Para reverter, é preciso **um novo deploy** (ou um *rollback*), e até ele terminar o erro continua no ar.

O risco está em juntar duas decisões diferentes: "o código chegou à produção" e "o usuário vê a novidade".

## A solução: a feature flag

Uma *feature flag* é um **interruptor no código**. Ela liga ou desliga uma função **sem precisar de novo deploy**. O código novo sobe desligado, e você libera quando quiser.

```python
if has_feature_flag("tela_inicial_v2", user):
    return tela_inicial_v2()      # versão nova
return tela_inicial()             # versão antiga
```

Isso separa duas coisas que parecem uma só:

- **Deploy:** o código sobe para produção, ainda desligado.
- **Release:** o usuário passa a ver a novidade, quando você liga a flag.

Com a flag no lugar, dá para:

- **Liberar aos poucos:** primeiro 5% (a equipe interna), depois 25%, depois 100%.
- **Desligar na hora:** se der problema, basta desativar a flag. Os usuários voltam para a versão antiga em segundos, sem novo deploy.

## Como implementar

O básico é uma tabela com o estado de cada flag. Para a liberação por porcentagem, o ponto essencial é **sortear o usuário sempre para o mesmo grupo**:

```python
# models.py
class Flag(models.Model):
    nome = models.CharField(max_length=80, unique=True)
    ativa = models.BooleanField(default=False)
    percentual = models.PositiveSmallIntegerField(default=0)  # 0 a 100
```

```python
# flags.py
import hashlib

def has_feature_flag(nome, usuario):
    flag = Flag.objects.filter(nome=nome).first()
    if not flag or not flag.ativa:
        return False

    # o mesmo usuário cai sempre no mesmo "balde" de 0 a 99
    chave = f"{nome}:{usuario.id}".encode()
    balde = int(hashlib.sha256(chave).hexdigest(), 16) % 100
    return balde < flag.percentual
```

Com isso, subir de 5% para 25% **só acrescenta usuários**: quem já via a novidade continua vendo, sem ficar "piscando" entre as versões.

## Detalhes que fazem diferença

- **Sorteio estável.** Nunca use `random()` a cada requisição: o mesmo usuário veria a tela nova numa hora e a antiga na outra. Use um hash do usuário, como acima.
- **Cuidado com o custo.** Consultar o banco a cada requisição pesa. Guarde as flags em cache e atualize quando alguém mudar.
- **Flag como botão de emergência.** Uma flag sem relação com a novidade, só para desligar uma integração instável (*kill switch*), já salva muita madrugada.
- **Quem pode mexer.** Alterar uma flag muda a produção. Limite quem tem acesso e registre quem ligou, quando e para quanto.
- **Ferramentas prontas.** Em Django existe o `django-waffle`. Também há serviços como Unleash e LaunchDarkly, que oferecem painel, regras por grupo e histórico.
- **Teste os dois caminhos.** Com a flag ligada e desligada. Quem só testa a versão nova descobre o erro da antiga no dia do rollback.

## O cuidado final: apague a flag

Terminou o rollout? **Apague a flag e o código antigo.** Flag esquecida vira bug difícil de achar e deixa o código cheio de `if`s que ninguém mais entende.

```python
# em 100% há semanas? remova o if, o else e o teste da versão antiga
return tela_inicial_v2()
```

Uma regra simples: ao criar a flag, já anote uma **data para removê-la**.

> **Resumo:** o deploy leva o código para a produção, a flag decide quem o vê. Libere aos poucos, desligue na hora e apague a flag quando terminar.

Esse cuidado de errar sem estrago combina com outro: repetir uma operação sem duplicar o efeito. Veja o post sobre [Idempotency-Key](../idempotency-key/).
