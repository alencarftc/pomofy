# Pomodoro Timer - Requisitos

## Requisitos Funcionais

### RF01: Estados do Timer

O sistema deve ter três estados de tempo distintos: "Foco" (trabalho, padrão de 25 minutos), "Pausa Curta" (padrão de 5 minutos) e "Pausa Longa" (padrão de 15 minutos).

### RF02: Ciclo Pomodoro

O sistema deve executar um ciclo Pomodoro: após um número configurável de sessões de "Foco" (padrão: 4), o sistema deve iniciar uma "Pausa Longa" em vez de uma "Pausa Curta".

### RF03: Controles do Timer

O usuário deve poder iniciar o timer.

Uma vez iniciado, o usuário deve poder pausar o timer.

Quando pausado, o usuário deve poder continuar o timer de onde parou.

O usuário deve poder reiniciar a contagem do ciclo atual a qualquer momento.

### RF04: Transição Automática

Ao final de um intervalo (seja "Foco" ou "Pausa"), o sistema deve passar automaticamente para o próximo intervalo no ciclo, sem necessidade de intervenção do usuário.

### RF05: Visualização do Tempo

O tempo restante do intervalo atual deve ser exibido de forma clara e centralizada, no formato MM:SS.

O sistema deve indicar visualmente qual é o estado atual (ex: "Foco", "Pausa Curta").

### RF06: Notificações

O sistema deve emitir um alerta sonoro ao final de cada intervalo.

O título da aba do navegador deve ser atualizado para indicar que o tempo acabou (ex: "O tempo acabou!").

### RF07: Rastreamento de Ciclos

O usuário deve poder ver quantos ciclos de "Foco" já foram completados na série atual antes da próxima "Pausa Longa".

### RF08: Configurações Personalizadas

O usuário deve poder acessar uma área de configurações para personalizar a duração (em minutos) de cada um dos três estados do timer.

O usuário deve poder configurar quantos ciclos de "Foco" são necessários para iniciar uma "Pausa Longa".

### RF09: Persistência das Configurações

As configurações personalizadas pelo usuário devem ser salvas no navegador e persistir entre as sessões (não devem ser resetadas ao fechar a aba).

---

## Requisitos Não-Funcionais

### RNF01: Usabilidade e Interface

A interface deve ser minimalista e intuitiva, com o timer e os controles principais sendo os únicos elementos de destaque.

### RNF02: Responsividade

A aplicação deve ser totalmente funcional e ter uma boa aparência tanto em dispositivos desktop quanto em dispositivos móveis (celulares e tablets).

### RNF03: Compatibilidade

A aplicação deve funcionar corretamente nas versões mais recentes dos principais navegadores (Chrome, Firefox, Safari, Edge).

### RNF04: Performance

O timer deve ser preciso e não deve consumir recursos excessivos do navegador enquanto estiver rodando em segundo plano.

### RNF05: Acessibilidade

Os textos e controles devem ter contraste de cor suficiente para serem legíveis. Os botões devem ser navegáveis utilizando o teclado.
