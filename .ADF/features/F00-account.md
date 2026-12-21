# F00: Account (login, signup, logout)

**Status:** Done (1.0.0)

- **Login** (`/login`): title "Strandmaatje", subtitle "Log in om de meldingen in jouw kustgemeente te zien.", fields "E-mailadres" and "Wachtwoord", button "Inloggen", link "Nog geen account? Account maken".
  - Empty field: "Vul je e-mailadres en wachtwoord in."
  - Wrong credentials: "Inloggen mislukt. Controleer je e-mailadres en wachtwoord."
- **Signup** (`/signup`): title "Account maken", subtitle "Je start als bezoeker. Redders krijgen hun rol van een beheerder.", fields name, email, password (at least 6 characters). After signup the user is **not** logged in: they land on the login screen with the blue text "Account aangemaakt. Je kan nu inloggen." and their email already filled in.
- **Session:** stays logged in after closing or reloading the app.
- **Guard:** every screen except login and signup requires login; otherwise the user is sent to `/login`.
- **Logout:** in the settings screen (F06). Until F06 is built, "Afmelden" is in the bottom menu.
- **Test accounts:** `rik@gmail.com` (admin), `jef@gmail.com` (redder), `marina@gmail.com` (bezoeker), all with password `wachtwoord123`.
