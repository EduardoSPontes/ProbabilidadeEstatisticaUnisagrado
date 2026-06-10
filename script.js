const ctx = document.getElementById("graficoBarras");

if (ctx) {
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["1", "2", "3", "4", "5"],
            datasets: [
                {
                    label: "Frequência",
                    data: [2, 4, 5, 6, 3],
                    backgroundColor: [
                        "#2563eb",
                        "#3b82f6",
                        "#60a5fa",
                        "#93c5fd",
                        "#bfdbfe"
                    ],
                    borderColor: "#1e3a8a",
                    borderWidth: 1,
                    borderRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true
                },
                title: {
                    display: true,
                    text: "Distribuição de Frequência"
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Frequência"
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "Valor"
                    }
                }
            }
        }
    });
}

const histograma = document.getElementById("histogramaChart");

if (histograma) {

    new Chart(histograma, {

        type: "bar",

        data: {

            labels: [
                "0-10",
                "10-20",
                "20-30",
                "30-40",
                "40-50"
            ],

            datasets: [

                {

                    label: "Frequência",

                    data: [3, 7, 12, 8, 5],

                    backgroundColor: [
                        "#2563eb",
                        "#3b82f6",
                        "#60a5fa",
                        "#93c5fd",
                        "#bfdbfe"
                    ],

                    borderColor: "#1e40af",

                    borderWidth: 1,

                    /*
                      Barras encostadas para simular
                      um histograma
                    */

                    barPercentage: 1,

                    categoryPercentage: 1

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: true

                },

                title: {

                    display: true,

                    text: "Histograma de Frequência"

                }

            },

            scales: {

                x: {

                    title: {

                        display: true,

                        text: "Intervalos de Classe"

                    },

                    grid: {

                        display: false

                    }

                },

                y: {

                    beginAtZero: true,

                    title: {

                        display: true,

                        text: "Frequência"

                    }

                }

            }

        }

    });

}

function calcularEstatistica() {

    const texto = document
        .getElementById("dados")
        .value
        .replace(/,/g, " ")
        .replace(/;/g, " ");

    let numeros = texto
        .split(/\s+/)
        .filter(v => v !== "")
        .map(Number)
        .filter(v => !isNaN(v));

    if (numeros.length === 0) {
        alert("Digite valores válidos.");
        return;
    }

    numeros.sort((a, b) => a - b);

    const qtd = numeros.length;

    const soma = numeros.reduce((a, b) => a + b, 0);

    const media = soma / qtd;

    const minimo = numeros[0];

    const maximo = numeros[qtd - 1];

    const amplitude = maximo - minimo;

    let mediana;

    if (qtd % 2 === 0) {
        mediana =
            (numeros[qtd / 2 - 1] + numeros[qtd / 2]) / 2;
    } else {
        mediana = numeros[Math.floor(qtd / 2)];
    }

    const frequencias = {};

    numeros.forEach(n => {
        frequencias[n] = (frequencias[n] || 0) + 1;
    });

    let maiorFreq = 0;

    let moda = [];

    for (let valor in frequencias) {

        if (frequencias[valor] > maiorFreq) {

            maiorFreq = frequencias[valor];

            moda = [valor];

        } else if (frequencias[valor] === maiorFreq) {

            moda.push(valor);

        }

    }

    const variancia =
        numeros.reduce((acc, n) => {

            return acc + Math.pow(n - media, 2);

        }, 0) / qtd;

    const desvio = Math.sqrt(variancia);

    document.getElementById("qtd").textContent = qtd;

    document.getElementById("soma").textContent = soma.toFixed(2);

    document.getElementById("media").textContent = media.toFixed(2);

    document.getElementById("mediana").textContent = mediana.toFixed(2);

    document.getElementById("moda").textContent = moda.join(", ");

    document.getElementById("minimo").textContent = minimo;

    document.getElementById("maximo").textContent = maximo;

    document.getElementById("amplitude").textContent = amplitude;

    document.getElementById("variancia").textContent =
        variancia.toFixed(2);

    document.getElementById("desvio").textContent =
        desvio.toFixed(2);

}

function limparCalculadora() {

    document.getElementById("dados").value = "";

    [
        "qtd",
        "soma",
        "media",
        "moda",
        "mediana",
        "minimo",
        "maximo",
        "amplitude",
        "variancia",
        "desvio"
    ].forEach(id => {

        document.getElementById(id).textContent = "-";

    });

}

/* ================= LIGHTBOX ================= */

function abrirImagem(src){

    document.getElementById("lightbox").style.display = "flex";

    document.getElementById("imagemLightbox").src = src;

}

function fecharImagem(){

    document.getElementById("lightbox").style.display = "none";

}