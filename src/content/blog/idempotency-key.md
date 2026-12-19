---
titulo: "Cliente clicou 2x? Cobre uma vez só com Idempotency-Key"
resumo: "Como evitar cobranças duplicadas em retries, usando uma chave de idempotência."
data: 2026-12-17
tags: ["apis", "pagamentos", "backend"]
---

Você já clicou duas vezes no botão "Pagar" porque a tela demorou? Ou o app perdeu a conexão no meio e tentou de novo sozinho? Em uma API sem proteção, **cada tentativa vira uma cobrança**.

## O problema

Pense neste fluxo:

1. O app envia `POST /pagamentos` com R$ 150.
2. O servidor cobra, mas a resposta demora e o app dá *timeout*.
3. O app não sabe se deu certo, então **envia de novo**.
4. O servidor vê uma requisição nova e cobra outra vez.

Resultado: **2 cobranças para 1 pedido**. O cliente ficou sem R$ 150 a mais, e você ficou com um chamado de suporte.

Repetir a requisição é uma atitude correta do cliente, já que ele não tem como saber o que aconteceu. O problema está em o servidor tratar a repetição como um pedido novo.

## A solução: a chave de idempotência

Uma operação é **idempotente** quando fazer a mesma coisa várias vezes tem o mesmo efeito que fazer uma. O cliente gera um identificador único para cada *intenção* de pagamento e o envia em um cabeçalho:

```http
POST /pagamentos
Idempotency-Key: abc-123

{ "valor": 150.00, "pedido_id": 42 }
```

O servidor passa a seguir esta regra:

- **Chave nova:** processa, cobra e **guarda a resposta** junto com a chave.
- **Chave já vista:** **não processa de novo** e devolve a resposta que guardou.

Assim, o retry dá a mesma resposta e **só uma cobrança** acontece.

## Como implementar

O ponto essencial é a **restrição `UNIQUE` no banco**, ligada ao usuário. Ela garante a regra mesmo quando duas requisições chegam ao mesmo tempo.

```python
# models.py
class ChaveIdempotencia(models.Model):
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    chave = models.CharField(max_length=100)
    hash_requisicao = models.CharField(max_length=64)
    status_code = models.PositiveSmallIntegerField(null=True)
    resposta = models.JSONField(null=True)
    criada_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["usuario", "chave"], name="uniq_usuario_chave")
        ]
```

```python
# views.py (versão simplificada)
def criar_pagamento(request):
    chave = request.headers.get("Idempotency-Key")
    if not chave:
        return JsonResponse({"erro": "Idempotency-Key obrigatório"}, status=400)

    try:
        registro = ChaveIdempotencia.objects.create(
            usuario=request.user, chave=chave, hash_requisicao=hash_do_corpo(request)
        )
    except IntegrityError:
        # a chave já existe: devolve o que foi guardado
        registro = ChaveIdempotencia.objects.get(usuario=request.user, chave=chave)
        if registro.hash_requisicao != hash_do_corpo(request):
            return JsonResponse({"erro": "chave usada com outro corpo"}, status=422)
        if registro.resposta is None:
            return JsonResponse({"erro": "em processamento"}, status=409)
        return JsonResponse(registro.resposta, status=registro.status_code)

    resposta = cobrar(request)          # a cobrança acontece uma vez só
    registro.status_code, registro.resposta = 201, resposta
    registro.save()
    return JsonResponse(resposta, status=201)
```

## Detalhes que fazem diferença

- **Mesma chave, corpo diferente:** é erro do cliente. Compare um hash do corpo e responda **422**.
- **Duas requisições simultâneas com a mesma chave:** o `UNIQUE` deixa só uma criar o registro. A outra recebe **409** ou espera.
- **Quem gera a chave:** o **cliente**, uma por intenção (um UUID por tentativa de pagamento), e a reusa nos retries.
- **Validade:** não guarde para sempre. Chaves de 24 horas costumam bastar, e uma rotina apaga as antigas.
- **Onde aplicar:** em `POST` que cria algo ou cobra. `GET`, `PUT` e `DELETE` já costumam ser idempotentes por natureza.

> **Resumo:** retry sem susto. O cliente pode repetir à vontade, e o servidor cobra uma vez.

Esse cuidado também vale para consumidores de fila, que podem receber a mesma mensagem duas vezes. Veja o post sobre [Fila ou Pub/Sub](../pubsub-vs-fila/).
