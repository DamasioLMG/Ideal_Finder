/* style.css */
#search-btn:hover {
background-color: #ff6b6b;
}


/* ======= Resultados ======= */
.results {
display: grid;
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
gap: 20px;
width: 90%;
margin: 20px auto;
}


.result-item {
background-color: #1a1a1a;
border-radius: 10px;
padding: 15px;
text-align: center;
box-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
transition: transform 0.3s;
}


.result-item:hover {
transform: scale(1.05);
}


.result-item img {
width: 100%;
height: 180px;
object-fit: contain;
border-radius: 6px;
}


.result-item h3 {
font-size: 1.1em;
margin: 10px 0;
}


.result-item p {
color: #ff4545;
font-weight: bold;
}


.result-item a {
display: inline-block;
margin-top: 10px;
background-color: #ff4545;
color: #fff;
padding: 6px 12px;
border-radius: 5px;
text-decoration: none;
transition: background 0.3s;
}


.result-item a:hover {
background-color: #ff6b6b;
}


/* ======= Rodapé ======= */
footer {
text-align: center;
padding: 15px;
border-top: 1px solid #2a2a2a;
background-color: #141414;
color: #bbb;
font-size: 0.9em;
}


/* ======= Tema Claro ======= */
.light-theme {
background-color: #f6f6f6;
color: #111;
}


.light-theme header,
.light-theme nav,
.light-theme footer {
background-color: #e2e2e2;
color: #111;
}


.light-theme #search-input {
background-color: #fff;
color: #111;
border-color: #ff4545;
}


.light-theme .result-item {
background-color: #fff;
color: #111;
box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}