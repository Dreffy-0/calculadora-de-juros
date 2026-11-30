# Calculadora de Juros (Atividade - Slide 38)

Aplicativo mobile/web em **React Native + Expo** desenvolvido para o **Desafio dos Juros**, aplicando os conceitos de **Componentes Dinâmicos** vistos em sala:

- **Componentização e Props tipadas**: `OpcaoJuros`, `PainelResultado` e `BotaoPrincipal`.
- **Renderização dinâmica**: lista de opções com `.map()` e renderização condicional (`&&` e operador ternário).
- **Componentes de interação**:
  - `TextInput` para o valor emprestado (aceita vírgula ou ponto).
  - `Pressable` para os radio buttons e botões de ação.
  - `Slider` (`@react-native-community/slider`) ao escolher taxa personalizada.
  - `Switch` para arredondar o valor final para cima.

## Como executar

```powershell
cd calculadora-de-juros
npm install
npx expo start
```

## Como rodar os testes

```powershell
npm test
```
