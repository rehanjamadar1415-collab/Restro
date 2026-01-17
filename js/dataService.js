/*===FETCH MENU DATA===
-Fetches menu items from local jason file
-Handeles network and parsing errors safely
===*/
    export async function fetchMenuData() {
        try {
 //send request to fetch  menu data  
                const responce=await
                fetch("data/menu.json")
                //cheack if response is successful
                if(!responce.ok)throw new
                Error("Failed to load menu");
                
                //Parse and return JASON data
                return await responce.json();
        }catch(error){
            //log error for debugging 
            console.error(error);

            //return empty array as fallback to prevent app crash
            return[];
        }
    }
        
                
    