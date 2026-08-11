    
   
        // Step 3: Initialize map position
        var map = L.map('map').setView([27.7172, 85.3240], 13); // centered on nepal 

        // Step 4: Add imagery layer 
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
   