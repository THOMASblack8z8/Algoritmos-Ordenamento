 const numberInput = document.getElementById('numberInput');
        const bubbleSortBtn = document.getElementById('bubbleSortBtn');
        const selectionSortBtn = document.getElementById('selectionSortBtn');
        const insertionSortBtn = document.getElementById('insertionSortBtn');
        const mergeSortBtn = document.getElementById('mergeSortBtn');
        const originalListElement = document.getElementById('originalList');
        const sortedListElement = document.getElementById('sortedList');

        // Função para converter string de entrada em array de números
        function parseInput(input) {
            return input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
        }

        // Algoritmo Bubble Sort
        function bubbleSort(arr) {
            const array = [...arr]; // Cria uma cópia para não modificar o original
            const n = array.length;
            
            for (let i = 0; i < n - 1; i++) {
                for (let j = 0; j < n - i - 1; j++) {
                    if (array[j] > array[j + 1]) {
                        // Troca os elementos
                        [array[j], array[j + 1]] = [array[j + 1], array[j]];
                    }
                }
            }
            
            return array;
        }

        // Algoritmo Selection Sort
        function selectionSort(arr) {
            const array = [...arr]; // Cria uma cópia para não modificar o original
            const n = array.length;
            
            for (let i = 0; i < n - 1; i++) {
                let minIndex = i;
                
                // Encontra o índice do menor elemento no subarray não ordenado
                for (let j = i + 1; j < n; j++) {
                    if (array[j] < array[minIndex]) {
                        minIndex = j;
                    }
                }
                
                // Troca o elemento atual com o menor encontrado
                if (minIndex !== i) {
                    [array[i], array[minIndex]] = [array[minIndex], array[i]];
                }
            }
            
            return array;
        }

        // Algoritmo Insertion Sort
        function insertionSort(arr) {
            const array = [...arr]; // Cria uma cópia para não modificar o original
            const n = array.length;
            
            for (let i = 1; i < n; i++) {
                let key = array[i];
                let j = i - 1;
                
                // Move os elementos do array[0..i-1] que são maiores que key
                // para uma posição à frente de sua posição atual
                while (j >= 0 && array[j] > key) {
                    array[j + 1] = array[j];
                    j--;
                }
                
                array[j + 1] = key;
            }
            
            return array;
        }

        // Algoritmo Merge Sort
        function mergeSort(arr) {
            if (arr.length <= 1) {
                return arr;
            }
            
            const mid = Math.floor(arr.length / 2);
            const left = arr.slice(0, mid);
            const right = arr.slice(mid);
            
            return merge(mergeSort(left), mergeSort(right));
        }

        function merge(left, right) {
            let result = [];
            let leftIndex = 0;
            let rightIndex = 0;
            
            // Combina os arrays ordenados
            while (leftIndex < left.length && rightIndex < right.length) {
                if (left[leftIndex] < right[rightIndex]) {
                    result.push(left[leftIndex]);
                    leftIndex++;
                } else {
                    result.push(right[rightIndex]);
                    rightIndex++;
                }
            }
            
            // Adiciona os elementos restantes
            return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
        }

        // Função para executar e exibir o resultado de um algoritmo
        function executeAlgorithm(algorithm, algorithmName) {
            const inputArray = parseInput(numberInput.value);
            
            if (inputArray.length === 0) {
                alert('Por favor, digite uma sequência válida de números.');
                return;
            }
            
            // Exibe a lista original
            originalListElement.textContent = inputArray.join(', ');
            
            // Executa o algoritmo e exibe o resultado
            const startTime = performance.now();
            const sortedArray = algorithm(inputArray);
            const endTime = performance.now();
            
            sortedListElement.textContent = sortedArray.join(', ');
            
            console.log(`${algorithmName} executado em ${(endTime - startTime).toFixed(2)}ms`);
        }

        // Event listeners para os botões
        bubbleSortBtn.addEventListener('click', () => executeAlgorithm(bubbleSort, 'Bubble Sort'));
        selectionSortBtn.addEventListener('click', () => executeAlgorithm(selectionSort, 'Selection Sort'));
        insertionSortBtn.addEventListener('click', () => executeAlgorithm(insertionSort, 'Insertion Sort'));
        mergeSortBtn.addEventListener('click', () => executeAlgorithm(mergeSort, 'Merge Sort'));

        // Exemplo inicial
        numberInput.value = "5,3,8,1,9,2,7,4,6";