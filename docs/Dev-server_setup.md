## DEV-SERVER SETUP

### Gör i ordning servern!

1. Logga in och byt lösenord

    - Mål: Du och **ENDAST DU** kommer in på servern.


    ```
    
    ssh root@ntig.dev -p 62104
    ```

    **62104** betyder porten till dev-servern.

    <p>Första gången får ni frågan "Are you sure you want to continue connecting?" — svara yes.
    
    Nu är ni inloggade som root , användaren som får göra allt på maskinen. Byt lösenordet direkt:</p>

    ```
    passwd
    ```

    <p>Ni ser inget medan ni skriver — inga stjärnor, inget alls. Det är meningen. Skriv lösenordet två gånger.</p>


2. Uppdatera systemet

    - Mål: alla program på servern är i sin senaste version.

    ```
    apt update
    apt update
    ```

    <p>Får ni frågor om att behålla eller ersätta konfigurationsfiler: behåll den nuvarande (standardsvaret).
    
    Om
    uppdateringen rör kärnan (kernel) föreslår systemet en omstart:</p>

    ```
    reboot
    ```

    <p> Vad är skillnaden mellan kommandona? </p>

    **apt update** hämtar hem katalogen över vilka paket som finns och i vilka versioner. 
    
    Den installerar
    ingenting. **apt full-upgrade** installerar sedan de nya versionerna — och får till skillnad från apt
    upgrade även ta bort paket när det krävs för att lösa beroenden.
    
    Utan **update** först jobbar **full upgrade** mot en gammal katalog och tror att allt redan är aktuellt.




3. Installera nginx

    - Mål: en webbserver är installerad och startar automatiskt.


    ```
    apt install nginx
    ```

    <p>Kontrollera</p>

    ```
    systemctl status nginx
    ```

    Ni ska se active (running) i grönt. Tryck q för att komma ut. Testa också att den svarar:

    ```
    curl -I http://localhost
    ```

    <p> Förväntat: 
    
    
    HTTP/1.1 200 OK och Server: nginx . Det är nginx egna välkomstsida.
    
    </p>



    <p>Vad gör en webbserver egentligen<p>

    <p> Den lyssnar på en port, tar emot ett HTTP-anrop som GET /style.css, översätter sökvägen till en fil på
    disken och skickar tillbaka innehållet. 
    
    Hittar den ingen fil svarar den 404. Det är hela jobbet — och just
    därför är det så viktigt vilken mapp ni pekar den mot.
    
    </p>

