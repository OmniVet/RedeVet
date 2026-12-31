# RedeVet: como colocar no ar de graça

## 1. Ver funcionando
Publicado sem configurar nada, o site abre em modo demonstração (perfis fictícios).

## 2. Criar o Firebase (console.firebase.google.com)
1. Criar projeto (plano Spark, sem cartão).
2. Authentication > Método de login > ativar **Google** (escolha o e-mail de suporte) e **E-mail/senha**.
3. Firestore Database > Criar banco (modo produção, região southamerica-east1).
4. Firestore > Regras: apague tudo, cole o arquivo `firestore.rules` e publique.
5. Configurações do projeto > Seus apps > Web (</>): copie apiKey, authDomain, projectId e appId para `config.js`.

A apiKey do Firebase para web pode ficar pública; quem protege os dados são as regras do passo 4.

## 3. Publicar no GitHub Pages (github.com)
1. Criar um repositório **público** (o Pages gratuito exige).
2. Add file > Upload files: envie `index.html`, `app.js`, `style.css`, `config.js`, `logo.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `manifest.webmanifest`.
3. Settings > Pages > Deploy from a branch > `main` / `(root)`.
4. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
5. No Firebase: Authentication > Configurações > Domínios autorizados > adicione `SEU-USUARIO.github.io`.

## 4. Virar administrador
1. Crie sua conta no site (Google ou e-mail e senha) e preencha seu perfil.
2. No Firebase: Authentication > Usuários > copie o seu **UID**.
3. Firestore > Iniciar coleção `admins` > ID do documento = seu UID > um campo qualquer (ex.: `ativo` = true).
4. Recarregue o site: aparece a aba **Aprovar**. Aprove o seu próprio perfil por ali.

## 5. Liberar acessos
Na aba Aprovar, confira o CRMV (consulta no site do CRMV/CFMV), o título de especialista ou o
comprovante de matrícula (peça por e-mail) e toque em Aprovar.

## Dados pessoais
CPF, RG, nascimento e documento ficam numa área que só você e o dono veem. A foto do documento é apagada
quando você aprova. Troque o `CONTATO_LGPD` no `config.js` e peça a um advogado para revisar os dois termos.

## Antes de abrir ao público
- Teste com 2 contas: uma pendente não pode ver os outros perfis; contato não marcado como "mostrar" só aparece após o aceite.
- Escreva um termo de uso e uma política de privacidade (LGPD) com um canal para exclusão de dados.
- Limites gratuitos do Firestore: 50 mil leituras e 20 mil gravações por dia. Cada abertura da lista lê um
  documento por perfil, então com muitos membros será preciso paginar.
- A foto é reduzida e salva no banco, porque o Cloud Storage exige o plano pago (Blaze).
