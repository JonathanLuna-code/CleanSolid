(() => {


    // Resolver sin la triple condicional dentro del if
    // includes? arrays?
    function isRedFruit(fruit: string): boolean {
    return ['manzana', 'cereza', 'ciruela'].includes(fruit);
    }

    // Simplificar esta función
    // switch? Object literal? validar posibles colores
    function getFruitsByColor(color: string): string[] {

        const fruitsByColor: Record<string, string[]> = {
            red: ['manzana', 'fresa'],
            yellow: ['piña', 'banana'],
            purple: ['moras', 'uvas'],
        };

        const fruits = fruitsByColor[color];

        if (!fruits) {
            throw Error('the color must be: red, yellow, purple');
        }

        return fruits;
    }

    // Simplificar esta función
    const steps = {
        first: true,
        second: true,
        third: true,
        fourth: true,
    };

    function workingSteps() {

        if (!steps.first) {
            return 'First step broken.';
        }

        if (!steps.second) {
            return 'Second step broken.';
        }

        if (!steps.third) {
            return 'Third step broken.';
        }

        if (!steps.fourth) {
            return 'Fourth step broken.';
        }

        return 'Working properly!';
    }


    // isRedFruit
    console.log({ isRedFruit: isRedFruit('cereza'), fruit: 'cereza' }); // true
    console.log({ isRedFruit: isRedFruit('piña'), fruit: 'piña' }); // true

    //getFruitsByColor
    console.log({ redFruits: getFruitsByColor('red') }); // ['manzana', 'fresa']
    console.log({ yellowFruits: getFruitsByColor('yellow') }); // ['piña', 'banana']
    console.log({ purpleFruits: getFruitsByColor('purple') }); // ['moras', 'uvas']
    // console.log({ pinkFruits: getFruitsByColor('pink') }); // Error: the color must be: red, yellow, purple

    // workingSteps
    console.log({ workingSteps: workingSteps() }); // Cambiar los valores de la línea 31 y esperar los resultados


})();




