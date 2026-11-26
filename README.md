# CT Raiz Jiu-Jitsu Point

Página de apresentação do **CT Raiz Jiu-Jitsu Point**, centro de treinamento da equipe Raiz Jiu-Jitsu em Camaçari-BA, comandado pelo professor **Roger**.

A página mostra o CT, os benefícios da prática do jiu-jitsu, a grade de horários das turmas (Kids, Infantojuvenil, Iniciante e Adulto), a localização com mapa e os contatos (WhatsApp e Instagram).

## Tecnologias

- [React](https://react.dev/)
- [Vite](https://vite.dev/)

## Como rodar

Requer Node.js 20 ou superior.

```bash
cd frontend
npm install
npm run dev
```

Acesse http://localhost:5173.

Para gerar a versão de produção:

```bash
npm run build
```

## Deploy com Docker

O container compila o projeto e serve os arquivos com um Nginx interno, exposto só em `127.0.0.1`. O domínio e o HTTPS ficam com o Nginx da VPS.

```bash
cp .env.example .env        # ajuste FRONTEND_PORT se a 8080 estiver ocupada
docker compose up -d --build
```

No Nginx da VPS, aponte o site para o container:

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Para atualizar depois de um `git pull`, rode `docker compose up -d --build` de novo.

## Estrutura

```
frontend/
├── public/            # favicon
└── src/
    ├── assets/        # foto da equipe
    ├── components/    # Logo
    ├── data.js        # contatos, endereço e horários das aulas
    ├── App.jsx        # seções da página
    └── index.css      # estilos
```

Para atualizar horários, telefone ou endereço, edite `frontend/src/data.js`.

## Contato

- 📍 Rua Beira Rio, Verde Horizonte, Camaçari-BA
- 📱 +55 71 9192-9405 (Prof. Roger)
- 📸 [@ctraizjiujitsu_point](https://www.instagram.com/ctraizjiujitsu_point/)
