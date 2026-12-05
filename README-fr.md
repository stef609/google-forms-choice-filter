# Google Forms Choice Filter

Alternative native et sécurisée à « Choice Eliminator » pour Google Forms via Apps Script. 
Supprime automatiquement les choix déjà sélectionnés. 
Avantages : 100 % gratuit, sans plugin tiers, confidentialité totale (aucune donnée transmise à l'extérieur) et permissions strictement limitées au formulaire concerné.

## Instructions d'installation

### 1. Préparer votre formulaire Google Forms
1. Ouvrez votre formulaire Google Forms en mode édition.
2. Assurez-vous que la question contenant les créneaux horaires ou les options est configurée
   en **Choix multiples** ou **Liste déroulante** (n'utilisez pas les cases à cocher).
4. Ajoutez proprement toutes vos options ou créneaux disponibles et supprimez les éventuels choix inutiles par défaut.

### 2. Ajouter le script Apps Script
1. En haut à droite de l'éditeur Google Forms, cliquez sur les **trois points verticaux (⋮)** à côté de votre icône de profil et sélectionnez **Apps Script**.
2. Supprimez tout code d'exemple présent dans l'éditeur `Code.gs`.
3. Copiez et collez le script dans `Code.gs`.
4. Modifiez la constante `QUESTION_TITLE` en haut du script afin qu'elle corresponde exactement au début du titre de votre question.
5. Cliquez sur l'icône **Enregistrer** (disquette).

### 3. Configurer le déclencheur automatique (trigger)
1. Dans le menu latéral gauche de l'éditeur Apps Script, cliquez sur l'icône **Déclencheurs/Triggers** (réveil).
2. Cliquez sur **+ Ajouter un déclencheur** en bas à droite.
3. Configurez les paramètres comme suit :
   * **Choisir la fonction à exécuter :** `onFormSubmit`
   * **Choisir le déploiement à exécuter :** `Head`
   * **Sélectionner la source de l'événement :** `From form`
   * **Sélectionner le type d'événement :** `onFormSubmit`
4. Cliquez sur **Enregistrer**.
5. **Autoriser le script :**
   Lorsqu'une fenêtre de sécurité Google apparaît, sélectionnez votre compte Google, cliquez sur **Paramètres avancés**
   -> **Accéder à [Nom du projet] (non sécurisé)** -> **Autoriser**.
   *(Cela accorde des permissions uniquement à votre propre script pour ce formulaire spécifique.)*

### 4. Tester et nettoyer
1. Ouvrez l'aperçu en direct de votre formulaire (cliquez sur l'icône **œil** en haut à droite).
2. Soumettez une réponse test en sélectionnant l'une des options.
3. Actualisez la page d'aperçu du formulaire pour vérifier que l'option sélectionnée a bien disparu.
4. Retournez dans l'onglet **Réponses** de l'éditeur du formulaire, supprimez votre réponse test,
5. puis réajoutez manuellement l'option testée dans la question avant de partager le formulaire.

```
