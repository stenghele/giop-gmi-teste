/* =====================================================================
   SIGOP — configuração do Firebase (PROJETO DE TESTE, não produção).

   IMPORTANTE: NÃO use aqui o Firebase de produção "gmi-pos" — ele é usado
   ao vivo pelas viaturas. Para testar o SIGOP com login e Central:

   1. Crie um projeto Firebase novo e separado (console.firebase.google.com).
   2. Ative Authentication (e-mail/senha) e Firestore.
   3. Copie as regras do projeto de produção para o de teste.
   4. Cole abaixo as credenciais do projeto de TESTE (Configurações do projeto
      → Seus apps → Web).

   Enquanto os valores forem "COLE_AQUI", o app roda sem backend (sem login):
   dá para navegar pela interface, e a Central/escala/guardas ficam inertes.
   ===================================================================== */
window.GMI_FIREBASE = {
  apiKey: "COLE_AQUI",
  authDomain: "COLE_AQUI",
  projectId: "COLE_AQUI",
  storageBucket: "COLE_AQUI",
  messagingSenderId: "COLE_AQUI",
  appId: "COLE_AQUI"
};
