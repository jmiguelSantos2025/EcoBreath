# EcoBreath

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React Native](https://img.shields.io/badge/React_Native-0.76.9-20232A?logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK_52-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore%20%7C%20RTDB-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Web-6C757D)](#tecnologias)
[![Database](https://img.shields.io/badge/Database-may_be_offline-lightgrey?logo=firebase&logoColor=black)](#disponibilidade-do-banco-de-dados)

Aplicativo mobile para monitoramento de qualidade do ar e condições ambientais em ambientes internos, desenvolvido com React Native e Expo.

## Disponibilidade do banco de dados

O ecoBreath depende de serviços Firebase (Authentication, Firestore e Realtime Database). Se o backend estiver offline, sem credenciais válidas ou indisponível, funcionalidades online como login, cadastro, sincronização e monitoramento em tempo real podem não funcionar.

Para cenários sem backend, o app suporta modo de acesso local por configuração de ambiente (veja [Modo de autenticação local](#modo-de-autenticação-local)).

## Sobre o projeto

O **ecoBreath** foi criado para acompanhar indicadores ambientais e apoiar o monitoramento da qualidade do ar. A aplicação oferece autenticação de usuários, visualização de dados, geração de relatórios e integração com recursos do dispositivo.

## Funcionalidades

- Autenticação de usuários (e-mail/senha via Firebase)
- Monitoramento de indicadores ambientais (ex.: CO₂, CO, COV e temperatura)
- Visualização de dados em tela e gráficos
- Histórico e geração de relatório em PDF
- Recuperação de senha por e-mail
- Fluxo de conexão/configuração do dispositivo
- Notificações e recursos de localização
- Suporte a Android, iOS e Web (Expo)

## Tecnologias

- **Framework:** React Native + Expo (SDK 52)
- **Linguagem:** TypeScript
- **Roteamento:** Expo Router
- **Backend/BaaS:** Firebase (Auth, Firestore, Realtime Database)
- **UI:** React Native Paper, React Native Vector Icons
- **Navegação:** React Navigation
- **Gráficos:** Victory Native, React Native Chart Kit
- **Mapas/Localização:** React Native Maps, Expo Location
- **Utilitários:** Expo Notifications, Expo Print, Expo Sharing, Async Storage

## Estrutura do projeto

```text
ecoBreath/
├── src/
│   ├── app/                 # Rotas/telas (Expo Router)
│   └── Components/          # Componentes e lógica reutilizável
├── assets/                  # Imagens e recursos estáticos
├── App.tsx                  # Entrada complementar do app
├── index.ts                 # Registro do app
├── firebaseConfig.tsx       # Inicialização e configuração do Firebase
├── app.json                 # Configuração do Expo
├── eas.json                 # Configuração EAS
├── package.json             # Dependências e scripts
├── .env.example             # Exemplo de variáveis de ambiente
└── tsconfig.json            # Configuração TypeScript
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) (recomendado: LTS)
- npm
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (via `npx expo`)
- Conta/projeto Firebase configurado (para funcionalidades online)

Para execução em dispositivos/emuladores:

- **Android:** Android Studio + Android SDK
- **iOS:** Xcode (macOS)

## Instalação e execução

1. Clone o repositório:

```bash
git clone https://github.com/jmiguelSantos2025/EcoBreath.git
cd ecoBreath
```

2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

4. Preencha o `.env` com as credenciais do seu projeto Firebase.

5. Inicie o projeto:

```bash
npx expo start -c
```

> O parâmetro `-c` limpa o cache do Metro/Expo e ajuda a carregar novas variáveis de ambiente.

## Variáveis de ambiente

O projeto utiliza variáveis `EXPO_PUBLIC_*` (padrão do Expo). Um modelo está disponível em [`.env.example`](.env.example).

```env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_DATABASE_URL=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

### Modo de autenticação local

Para acessar o app sem Firebase (útil quando o banco estiver offline), configure no `.env`:

```env
# Desativa autenticação (entra direto)
EXPO_PUBLIC_AUTH_MODE=off

# OU exige senha local (sem Firebase)
EXPO_PUBLIC_AUTH_MODE=local
EXPO_PUBLIC_LOCAL_ACCESS_PASSWORD=sua_senha_local
```

- `EXPO_PUBLIC_AUTH_MODE=firebase` (padrão): autenticação normal via Firebase.
- `EXPO_PUBLIC_AUTH_MODE=local`: login por senha local definida no `.env`.
- `EXPO_PUBLIC_AUTH_MODE=off`: desativa a autenticação e permite acesso direto.

> [!NOTE]
> O modo local/offline é destinado a acesso local/desenvolvimento. Recursos que dependem do Firebase continuam indisponíveis sem backend.

## Scripts disponíveis

```bash
npm start         # Inicia o servidor de desenvolvimento Expo
npm run android   # Inicia no Android
npm run ios       # Inicia no iOS
npm run web       # Inicia no navegador
```

## Solução de problemas

- **Erro de configuração do Firebase / login não funciona:** verifique se o `.env` foi criado e preenchido corretamente, depois reinicie com `npx expo start -c`.
- **Dados não carregam ou ficam desatualizados:** confirme se o Realtime Database/Firestore está ativo e se as regras/permissões do Firebase permitem acesso.
- **Banco de dados offline:** valide o status do projeto Firebase e a conexão de rede; algumas telas dependem de dados remotos em tempo real.
- **Problemas de cache:** execute `npx expo start -c`.

## Status

- Projeto finalizado.
- Dependente de infraestrutura Firebase para operação completa.

## Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais informações.
