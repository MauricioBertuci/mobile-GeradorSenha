# Gerador de Senhas (React Native)

Aplicativo mobile construído com React Native e Expo para gerar senhas fortes de forma rápida. A tela principal permite ajustar o tamanho da senha com um slider, gerar um novo valor aleatório e visualizar o resultado em um modal que também oferece cópia para a área de transferência.

## Funcionalidades
- Definição do número de caracteres entre 6 e 20 por meio do slider.
- Criação de senhas com letras maiúsculas, minúsculas, números e símbolos.
- Exibição da senha gerada em um modal dedicado.
- Copiar senha com toque prolongado no campo exibido.

## Tecnologias principais
- **React Native** + **Expo**
- **@react-native-community/slider** para o controle deslizante de tamanho.
- **expo-clipboard** para cópia da senha.

## Pré-requisitos
- Node.js instalado.
- Expo CLI (ou uso do Expo Go no dispositivo/emulador).

## Como executar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o projeto com Expo:
   ```bash
   npm start
   ```
3. Use o aplicativo Expo Go ou um emulador para abrir o projeto via QR Code ou escolhendo a plataforma (web/Android/iOS).

## Estrutura básica
- `index.js`: registra o componente raiz com o Expo.
- `src/componentes/Main/`: tela principal com slider e botão de geração de senha.
- `src/componentes/Modal/`: modal que exibe e permite copiar a senha gerada.

## Capturas futuras
Se fizer alterações visuais relevantes, inclua aqui screenshots atualizadas para facilitar a visualização rápida do app.
