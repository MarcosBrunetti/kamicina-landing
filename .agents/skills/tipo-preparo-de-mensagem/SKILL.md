---
name: tipo-preparo-de-mensagem
description: Use ao criar ou revisar uma landing page cuja conversão organiza uma necessidade e prepara uma mensagem editável para a pessoa copiar ou continuar depois.
---

# Landing de preparação de mensagem

## Quando usar

Use esta skill para páginas em que a pessoa escolhe um serviço, sinal ou motivo
de contato e recebe uma mensagem contextualizada para revisar. Ela não pressupõe
que o canal externo, o destinatário ou o envio já estejam configurados.

## Fluxo esperado

1. A pessoa encontra um assunto que reconhece.
2. Pode escolher um cuidado, sintoma ou outra categoria realmente oferecida.
3. A página monta uma mensagem curta a partir da escolha, sem inventar detalhes
   do veículo ou da situação.
4. A pessoa revisa e pode copiar o texto; a cópia não deve ser apresentada como
   envio.
5. A pessoa consegue fechar a prévia e continuar explorando a página.

## Regras de implementação

- Diferencie visual e funcionalmente serviço de sintoma quando isso mudar o
  texto preparado.
- Mantenha uma mensagem inicial segura quando nenhuma escolha foi feita.
- Mostre a prévia antes de qualquer saída para um canal externo.
- Sem destino aprovado, não crie `wa.me`, telefone fictício, envio automático
  ou botão que sugira uma conversa já aberta.
- Se for aprovado um número para WhatsApp, usar o formato internacional e texto
  codificado; abrir a conversa preenchida, deixando claro que a pessoa ainda
  decide se envia.
- Não transformar a interação em diagnóstico. Oriente a descrição do que foi
  percebido e, quando necessário, recomende avaliação profissional sem afirmar
  uma causa.
- Use controles com nomes claros, operação por teclado, foco visível, Escape
  para fechar a prévia e retorno de foco coerente.
- Informe sucesso ou falha da cópia com feedback acessível, sem bloquear o
  fluxo quando a Clipboard API não estiver disponível.

## Critérios de conclusão

- cada CTA prepara o assunto correto;
- seleções, estado vazio, cópia e fechamento foram testados;
- não há promessa de envio, destinatário inventado ou diagnóstico;
- teclado, foco, Escape e movimento reduzido foram considerados;
- o texto é curto, contextual e sem frases repetidas só para preencher a página.
