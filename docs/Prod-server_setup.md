## PROD-SERVER SETUP

### Gör i ordning servern!

1. Logga in och byt lösenord

    - Du ska vara den enda som kommer in på servern efter de här stegen.


    ```
    
    ssh root@ntig.dev -p 62122
    ```

    **62104** är porten till prod-servern.

    <p>När ni först försöker koppla till servern så kommer ni bli frågade att "Are you sure you want to continue connecting?" — svara 'yes'.
    
    Efter ni har svarat så blir ni inloggade som root , användaren som får göra allt på maskinen. Byt lösenordet direkt:</p>

    ```
    passwd
    ```

    <p>Inget syns i termnialen medan ni skriver — Det är med mening. Skriv lösenordet två gånger.
    
    Nu har du loggat in och bytt lösenord</p>


2. Uppdatera systemet

    - Alla program inom severn ska vara i deras senaste version efter de här stegen.

    ```
    apt update
    apt full-upgrade
    ```

    <p>Får ni frågor om att behålla eller ersätta konfigurationsfiler: så väjer ni att behålla den nuvarande (standardsvaret).
    
    Om
    uppdateringen rör kärnan (kernel) så kommer systemet föreslå ett omstart:</p>

    ```
    reboot
    ```
    <p>Detta kan ta runt 30 sekunder, logga in igen efter den är klar</p>

    <p> Vad är skillnaden mellan kommandona? </p>

    **apt update** hämtar hem katalogen över vilka paket som finns och i vilka versioner. 
    
    Den installerar
    ingenting. **apt full-upgrade** installerar sedan de nya versionerna — och får till skillnad från apt
    upgrade även ta bort paket när det krävs för att lösa beroenden.
    
    Utan **update** först jobbar **full upgrade** mot en gammal katalog och tror att allt redan är aktuellt.




3. Installera nginx

    - En webbserver är installerad och ska starta automatiskt.


    ```
    apt install nginx
    ```

    <p>Kontrollera att servern är uppe</p>

    ```
    systemctl status nginx
    ```

    Ni ska se att det står "active (running)" i grönt. Tryck 'q' för att komma ut. Testa också att den svarar:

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

