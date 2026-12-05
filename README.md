# google-forms-choice-filter
A secure, native alternative to "Choice Eliminator" for Google Forms using Apps Script. Automatically removes previously selected options. Benefits: 100% free, no third-party add-ons, complete privacy (no data sent externally), and permissions strictly limited to the specific form.

## Setup Instructions

### 1. Prepare Your Google Form
1. Open your Google Form in edit mode.
2. Ensure your time-slot or option question is set to **Multiple choice** or **Dropdown** (do not use Checkboxes).
3. Add all your available options/slots cleanly and remove any unused placeholders.

### 2. Add the Apps Script
1. In the top-right corner of the Google Form editor, click the **three vertical dots (⋮)** next to your profile icon and select **Apps Script**.
2. Delete any placeholder code in the `Code.gs` editor.
3. Copy and paste the script into `Code.gs`.
4. Update the `QUESTION_TITLE` constant at the top of the script so it matches the exact start of your question's title.
5. Click the **Save** icon (floppy disk).

### 3. Configure the Automatic Trigger
1. In the left sidebar of the Apps Script editor, click the **Triggers** icon (alarm clock).
2. Click **+ Add Trigger** in the bottom-right corner.
3. Configure the trigger settings as follows:
   * **Choose which function to run:** `onFormSubmit`
   * **Choose which deployment should run:** `Head`
   * **Select event source:** `From form`
   * **Select event type:** `On form submit`
4. Click **Save**.
5. **Authorize the script:** When the Google security prompt appears, select your Google account, click **Advanced** -> **Go to [Project Name] (unsafe)** -> **Allow**. *(This grants permissions strictly to your own script for this specific form.)*

### 4. Test and Clean Up
1. Open the live preview of your form (click the **eye icon** at the top right).
2. Submit a test response selecting one of the options.
3. Refresh the form preview page to verify that the selected option has been removed.
4. Go back to the **Responses** tab in the form editor, delete your test response, and manually re-add the test option to the question before sharing the form.
