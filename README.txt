Everything kept on this computer only (not on GitHub, not on the live site).
Run the commands from D:\Client\Merit.

1. Website design options (1, 1.5, 2, 3, 4, Final), section compare page, menu options
       python -m http.server 8820 -d local-only/dist
   http://localhost:8820/option1/   /option1-5/   /option2/   /option3/   /option4/
   http://localhost:8820/final/     /compare/     /menu-options/
   Their source folders: site, site15, site2, site3 (and site3-wow), site4, site-final, deploy

2. The five sign in designs
       npx next dev local-only/login-options -p 8810
   http://localhost:8810/login-options/

3. The sign in, sign up and password screens as they looked before the "Your journey" design
       npx next dev local-only/old-login-screens -p 8830
   http://localhost:8830/login/   /register/   /forgot-password/   /reset-password/

4. Home page "Featured jobs" section: four layouts and six colours
   Open local-only/featured-options/index.html in a browser.
   A job list, B spotlight, C industry tabs, D heading beside the jobs.
   On the live site: B (spotlight) in Royal blue.

Also here: video, Logo, loader-frames, the master plan PDF, and history-backup.bundle
(the old Git history from before it was erased).
