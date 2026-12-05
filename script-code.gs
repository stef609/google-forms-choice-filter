// Début exact du titre de votre question sur les créneaux horaires
const QUESTION_TITLE = "Choisissez votre heure pour le rendez-vous";

// Message affiché si tous les créneaux ont été réservés
const FULL_MESSAGE = "Tous les créneaux horaires sont complets.";

function onFormSubmit(e) {
  const lock = LockService.getScriptLock();
  // Évite les doubles réservations si deux parents valident à la même seconde
  lock.waitLock(10000);

  try {
    const form = FormApp.getActiveForm();
    const responses = form.getResponses();
    const items = form.getItems();

    // Recherche de la question des créneaux horaires
    const targetItem = items.find(item => item.getTitle().startsWith(QUESTION_TITLE));
    if (!targetItem) return;

    // Récupération de tous les créneaux déjà réservés
    const bookedSlots = new Set();
    responses.forEach(response => {
      const itemResponse = response.getResponseForItem(targetItem);
      if (itemResponse) {
        bookedSlots.add(itemResponse.getResponse());
      }
    });

    // Vérification que la question est bien un Choix multiple ou une Liste déroulante
    let choiceItem;
    if (targetItem.getType() === FormApp.ItemType.MULTIPLE_CHOICE) {
      choiceItem = targetItem.asMultipleChoiceItem();
    } else if (targetItem.getType() === FormApp.ItemType.LIST) {
      choiceItem = targetItem.asListItem();
    } else {
      return;
    }

    // Filtrage pour ne garder que les créneaux encore disponibles
    const currentChoices = choiceItem.getChoices();
    const remainingChoices = currentChoices.filter(
      choice => !bookedSlots.has(choice.getValue())
    );

    // Mise à jour des options (Google Forms exige au moins 1 choix affiché)
    if (remainingChoices.length > 0) {
      choiceItem.setChoices(remainingChoices);
    } else {
      choiceItem.setChoiceValues([FULL_MESSAGE]);
      form.setAcceptingResponses(false);
    }
  } finally {
    lock.releaseLock();
  }
}
