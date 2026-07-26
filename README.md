# Fabricio Bittencourt Advocacia - Landing Page

Este projeto é uma Landing Page otimizada para captação de clientes para o escritório de advocacia em Direito de Família e Sucessões do Dr. Fabrício Bittencourt.

## 🚀 Como Publicar na Hostinger via GitHub

Para que o site funcione perfeitamente na Hostinger através do repositório GitHub, o projeto já possui as seguintes configurações pré-ajustadas:

1. **`base: './'` no `vite.config.ts`**: Garante que os caminhos dos arquivos CSS e JavaScript sintam-se relativos, evitando tela branca na Hostinger.
2. **`public/.htaccess`**: Arquivo de reescrita Apache/LiteSpeed que redireciona rotas para o `index.html` e habilita compressão GZIP e cache de alta performance na Hostinger.
3. **Google Tag Manager**: Instalado com o código `GTM-JRNHH2X3`.

---

### Opção A: Publicação Automática na Hostinger (Git Integration)

1. Faça o **push** do código atualizado para o seu repositório no GitHub.
2. Acesse o **hPanel da Hostinger** e vá em **Git** (na seção *Avançado* ou *Website*).
3. Conecte seu repositório do GitHub.
4. Defina as rotas de build na Hostinger:
   - **Branch**: `main` (ou `master`)
   - **Comando de Build**: `npm install && npm run build`
   - **Diretório de destino (Public Directory)**: `dist`
5. Clique em **Criar / Implantar (Deploy)**.

---

### Opção B: Publicação Manual via Gerenciador de Arquivos / FTP

1. No seu computador, execute o comando de build na pasta do projeto:
   ```bash
   npm install
   npm run build
   ```
2. Uma pasta chamada **`dist`** será gerada no projeto.
3. Acesse o **Gerenciador de Arquivos da Hostinger** no domínio desejado.
4. Abra a pasta **`public_html`**.
5. Copie **todo o conteúdo de dentro da pasta `dist`** (incluindo o arquivo `.htaccess`, a pasta `assets` e o `index.html`) diretamente para a pasta **`public_html`**.

---

## 🛠️ Tecnologias Utilizadas
- React 19 + TypeScript
- Vite + Tailwind CSS
- Lucide React Icons
- Google Tag Manager (`GTM-JRNHH2X3`)
