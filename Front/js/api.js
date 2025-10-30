document.addEventListener('DOMContentLoaded', function() {
  const loginUser = async (email, password) => {
    try {
      // Appel à l'API backend Laravel pour la connexion
      const response = await axios.post('http://127.0.0.1:8000/api/login', {
        email,
        password,
      });

      // Affichage de la réponse complète pour vérifier la structure
      console.log('Réponse du serveur:', response.data);

      // Vérification et gestion du token
      if (response.data && response.data.token) {
        console.log('Connexion réussie !');
        
        // Enregistrement du token dans le localStorage
        localStorage.setItem('token', response.data.token);

        // Récupération du nom du réceptionniste (si rôle 'receptioniste')
        const userRole = response.data.user.role;
        const userName = response.data.user.first_name; // Assurez-vous que l'API retourne le nom

        // Si le rôle est "receptioniste", afficher le nom dans l'interface
        if (userRole === 'receptioniste') {
          // Affichage du nom dans l'élément du DOM
          const receptionisteNameElement = document.getElementById('receptionisteName');
          if (receptionisteNameElement) {
            receptionisteNameElement.textContent = userName;
          }


          console.log(receptionisteNameElement);
          
          // Redirection vers la page accueil des réceptionnistes
          window.location.href = '../receptionnistes/accueil.html'; 
        } else if (userRole === 'client') {
          window.location.href = 'index.html'; 
        } else {
          console.log('Rôle inconnu, redirection par défaut');
          window.location.href = '/page-accueil'; 
        }
      } else {
        console.log('Échec de la connexion : Pas de token');
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
    }
  };

  // Gestion de l'événement de soumission du formulaire
  document.getElementById('loginform').addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;

    await loginUser(email, password);
  });
});

// Gestion de l'événement de soumission du formulaireconst receptionisteNameElement = document.getElementById('receptionisteName');
console.log(receptionisteNameElement); // Vérifier si l'élément est bien trouvé

if (receptionisteNameElement) {
  receptionisteNameElement.textContent = userName;
} else {
  console.log('L\'élément receptionisteName est introuvable.');
}




