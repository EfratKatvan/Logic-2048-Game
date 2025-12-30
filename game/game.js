/*משתנים גלובלית */
let mat=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
let matdiv=[];
let score=0;
let scoreDiv=document.querySelector(".current");
let bestDiv=document.querySelector(".best");
let max=2048;
let user=JSON.parse(localStorage.getItem("currentUser"));
/*מאתחלת את העמוד*/

function start() 
{
   
    let hName=document.querySelector(".userName");
    hName.textContent=user.uname;
    max=2048;
    mat = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    score=0;
    let board = document.querySelector(".board");
    for (let i = 1; i <= 4; i++) {
        matdiv[i - 1] = [];
        for (let j = 1; j <= 4; j++) {
            let emptyDiv = document.createElement('div');
            emptyDiv.style.gridColumn = i;
            emptyDiv.style.gridRow = j;
            emptyDiv.style.backgroundColor = 'white';
            emptyDiv.style.borderRadius = '6px';
            emptyDiv.style.alignItems = 'center';
            emptyDiv.style.display = 'flex';
            emptyDiv.style.justifyContent = 'center';
            emptyDiv.style.fontSize = '40px';
            emptyDiv.style.fontWeight = 'bold';
            board.appendChild(emptyDiv);
            matdiv[i - 1][j - 1] = emptyDiv;
        }
    }    
    addTo();
    addTo();
    updateBoard();
    scoreDiv.textContent=score;
    bestDiv.textContent=user.best;
}
start();
/* פונקציה להוספת ערך 2 נוסף למשחק*/
function addTo()
{
    let col = Math.floor(Math.random() * 4) ;
    let row = Math.floor(Math.random() * 4) ;
    while(mat[row][col]!=0)
    {
         col = Math.floor(Math.random() * 4) ;
         row = Math.floor(Math.random() * 4) ;
    }
    mat[row][col]=2;  
}

/*פונקציה חץ למעלה */
function up()
{
    let row=1,mikum=1;
    for(let i=0;i<4;i++)
    {       
        mikum=1;  
        while(mikum<4)
        {
            row=mikum;
                if(mat[row][i]!=0)
                {
                    
                    while(row>0&&mat[row-1][i]==0)
                    {  
                            mat[row-1][i]+=mat[row][i];
                            mat[row][i]=0;
                            row--;
                    } 
                    if(row > 0 && mat[row - 1][i] == mat[row][i])
                    {
                            mat[row-1][i]+=mat[row][i];
                            score+=mat[row][i];
                            mat[row][i]=0;
                    }
                 }                                
                mikum++;
        }             
    }
    convert() ;  
 }

/*פונקציה חץ למעטה */
function down()
{
    let row=3,mikum=3;
    for(let i=0;i<4;i++)
    {       
        mikum=3;  
        while(mikum>=0)
        {
            row=mikum;
               if(mat[row][i]!=0)
                {
                    
                    while(row<3&&mat[row+1][i]==0)
                    {  
                            mat[row+1][i]+=mat[row][i];
                            mat[row][i]=0;
                            row++;
                    } 
                    if(row <3 && mat[row + 1][i] == mat[row][i])
                    {
                            mat[row+1][i]+=mat[row][i];
                            score+=mat[row][i];
                            mat[row][i]=0;
                    }
                 }  
                          
                mikum--;
        }             
    } 
    convert() ;  
}
/*פונקציה חץ לצד ימין */
function right()
{
    let col=1,mikum;
    for(let i=0;i<4;i++)
    {       
        mikum=3;  
        while(mikum>=0)
        {
            col=mikum;
            if(mat[i][col]!=0)
                {
                    
                    while(col<3&&mat[i][col+1]==0)
                    {  
                            mat[i][col+1]+=mat[i][col];
                            mat[i][col]=0;
                            col++;
                    } 
                    if(col <3 && mat[i][col+1] == mat[i][col])
                    {
                            mat[i][col+1]+=mat[i][col];
                            score+=mat[i][col];
                            mat[i][col]=0;
                    }
                 } 
                                
                mikum--;    
        }             
    } 
    convert() ;  
}
/*פונקציה חץ לצד שמאל */
function left()
{
    let col = 1, mikum = 1;
    for (let i = 0; i < 4; i++)
    {
        mikum = 1;
        while (mikum < 4)
        {
            col = mikum;
            if (mat[i][col] != 0)
            {
                
                while (col > 0 && mat[i][col - 1] == 0)
                {
                    mat[i][col - 1] += mat[i][col];
                    mat[i][col] = 0;
                    col--;
                }
                if (col > 0 && mat[i][col - 1] == mat[i][col]) 
                {
                    mat[i][col - 1] += mat[i][col];
                    score+=mat[i][col];
                    mat[i][col] = 0;
                }
            }
                     
            mikum++;
        }
    } 
    convert() ;      
}
/*פונקצית המרה של המטריצות */
function convert()
{
    let flag=false;
    for(let i=0;i<4;i++)
    {
        for(let j=0;j<4;j++)
        {
            if(mat[i][j]!=0)
            {
                if(matdiv[i][j].textContent!=mat[i][j])
                {
                    flag=true;
                }
                matdiv[i][j].textContent=mat[i][j];
                matdiv[i][j].style.backgroundColor = getColor(mat[i][j]);  
                if(mat[i][j]==max)
                {
                    showWinMessage();
                }
            }                   
        }

    }
    if(flag)
    {
            addTo();
            voice('./audio/button-3.wav');
    }
    isFaild();  
    scoreDiv.textContent=score;
    if(score>user.best) 
    {
            bestDiv.textContent=score;  
            user.best=score;
            localStorage.setItem("currentUser", JSON.stringify(user));
            let users = JSON.parse(localStorage.getItem("users"));
            users[user.uname] = user;
            localStorage.setItem("users", JSON.stringify(users));
    }
}
/*פונקצית עדכון הערכים */
function updateBoard() {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) 
         {
            let div = matdiv[i][j];
            if (mat[i][j] === 0) {
                div.textContent = "";
                div.style.backgroundColor = "white";
            } 
            else 
            {
                div.textContent = mat[i][j];
                div.style.backgroundColor = getColor(mat[i][j]);
                div.style.color = mat[i][j] > 4 ? "white" : "black";
            }
            div.style.gridColumn = j + 1;
            div.style.gridRow = i + 1;
        }
    }
}
function isFaild()
{
    let help=[[0, 0, 0, 0,0,0], [0, 0, 0, 0,0,0], [0, 0, 0, 0,0,0], [0, 0,0,0, 0, 0], [0, 0,0,0, 0, 0], [0, 0,0,0, 0, 0]];
    for(let i=1;i<5;i++)
    {
        for(let j=1;j<5;j++)
        {
            help[i][j]=mat[i-1][j-1];
        }
    }
    for(let i=1;i<5;i++)
    {
            for(let j=1;j<5;j++)
            {
                if(help[i][j]==help[i][j+1])
                {
                    return;
                }
                if(help[i][j]==help[i][j-1])
                {
                    return;
                }
                if(help[i][j]==help[i+1][j])
                {
                        return;
                }
                if(help[i][j]==help[i-1][j])
                {
                      return;
                }
                
            }
     }
    showFailMessage();
}
/*פונקצית הקול */
function voice(str)
{
    let audio = new Audio(str); 
    audio.volume = 0.5; 
    audio.play();
}
/*פונקציות האנימציה של ההצלחה */

function showWinMessage() {
    let p=document.querySelector('.reach');
    p.textContent=max+"!";
    document.getElementById("winMessage").style.display = "block";
    voice('./audio/magic-chime-01.wav');
    
}

function showFailMessage() {
    document.getElementById("failMessage").style.display = "block";
    voice('./audio/fail-trombone-01.wav');

    
}
function continueGame() {
    document.getElementById("winMessage").style.display = "none";
    max*=2;
}

function restartGame() 
{
    document.getElementById("failMessage").style.display = "none";
    document.getElementById("winMessage").style.display = "none";
    start();   
}




/*פונקציה לשינוי צבעים לפי מספרים */
function getColor(value) {
    switch (value) {
        case 2: return '#4dff4d';   
        case 4: return '#ffea4d';  
        case 8: return  '#ff944d'; 
        case 16: return  '#ff4d4d';
        case 32: return '#4dffea'; 
        case 64: return '#4d94ff'; 
        case 128: return '#7d4dff'; 
        case 256: return '#e64dff'; 
        case 512: return '#ff4da6'; 
        case 1024: return '#ff6699'; 
        case 2048: return '#ff33cc'; 
        default: return '#ffffff'; 
    }
}






/*התוכנית הראשית */
document.addEventListener("keydown",function(event){
    switch(event.key)
    {
        case "ArrowDown":
        down();
        updateBoard()
        
        break;
        case "ArrowUp":
        up(); 
        updateBoard()
       
        break;
        case "ArrowLeft":
        left();
        updateBoard()
         break;
        case "ArrowRight":
        right();
        updateBoard()
        
        break;
    }   
    
});
