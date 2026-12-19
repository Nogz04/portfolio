---
titulo: "Fila ou Pub/Sub? Quem precisa saber?"
resumo: "A diferença entre os dois modelos de mensageria com um exemplo simples: um pedido pago."
data: 2026-12-18
tags: ["mensageria", "arquitetura", "backend"]
---

Os dois padrões movem mensagens entre partes de um sistema, e por isso muita gente os confunde. A pergunta que separa um do outro é simples: **quantos destinatários precisam receber a mensagem?**

## O exemplo: um pedido foi pago

Quando um pedido é pago, várias coisas precisam acontecer:

- gerar a nota fiscal;
- avisar o cliente por e-mail;
- baixar o item do estoque;
- registrar na auditoria.

Algumas dessas tarefas devem rodar **uma vez só**. Outras interessam a **vários serviços ao mesmo tempo**. É aí que cada modelo entra.

## Fila (queue): dividir o trabalho

Na fila, cada mensagem é entregue a **um único consumidor**. Se existem dois workers lendo a mesma fila, um pega a mensagem e o outro espera a próxima.

```text
pedido_pago -> [fila] -> worker 1 (pega)
                         worker 2 (espera)
# só UM gera a nota fiscal
```

Isso é o que você quer para a nota fiscal: gerar duas vezes seria um problema. Colocar mais workers só aumenta a velocidade, sem duplicar o trabalho.

No Django, o Celery faz exatamente isso: você manda a tarefa e **um** worker a executa.

```python
# publica a tarefa em uma fila específica
gerar_nota_fiscal.apply_async(args=[pedido.id], queue="fiscal")
```

## Pub/Sub: espalhar o fato

No Pub/Sub, quem publica não sabe quem vai ler. Ele anuncia que **algo aconteceu**, e **todos os assinantes recebem uma cópia**.

```text
pedido_pago -> e-mail     (avisa o cliente)
            -> estoque    (baixa o item)
            -> auditoria  (registra)
# TODOS recebem uma cópia
```

O ganho está no desacoplamento. O serviço de pedidos não conhece o e-mail, o estoque nem a auditoria. Amanhã, se você criar um serviço de pontos de fidelidade, ele só precisa se inscrever no evento. **Nada no serviço de pedidos muda.**

## Como escolher

| Pergunta | Modelo |
| --- | --- |
| Só um consumidor deve processar? | Fila |
| Vários serviços reagem ao mesmo fato? | Pub/Sub |
| Quero dividir carga entre workers? | Fila |
| Quero adicionar interessados sem mexer em quem publica? | Pub/Sub |

> **Regra para guardar:** fila divide o trabalho, Pub/Sub espalha o fato.

## No dia a dia, os dois se combinam

É comum juntar os dois: um tópico Pub/Sub recebe o evento e **cada serviço assinante tem a sua própria fila**. Assim, o evento chega a todos, e dentro de cada serviço o trabalho é dividido entre vários workers. É o desenho de ferramentas como SNS com SQS, ou um exchange `fanout` do RabbitMQ ligado a várias filas.

## Cuidado: a entrega costuma ser "pelo menos uma vez"

Na maioria dos brokers, uma mensagem pode chegar **mais de uma vez** (por exemplo, depois de uma falha no meio do processamento). Por isso, o consumidor precisa ser **idempotente**: processar a mesma mensagem duas vezes tem que dar o mesmo resultado que processar uma. Esse é justamente o tema do [próximo post](../idempotency-key/).
