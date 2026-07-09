const speItem = document.querySelectorAll('.spe-item');
const speHeader = document.querySelectorAll('.spe-header');
const speDescription = document.querySelectorAll('.spe-description');

const reviews = document.querySelectorAll('.avis-case');
let currentReview = 0;

SpecialtiesCasesAnimation();
ReviewsAnimation();

function SpecialtiesCasesAnimation(){

    speItem.forEach((i, index) => {

        i.addEventListener('mouseenter', () => {
            speDescription[index].classList.add('active');
            speHeader[index].classList.add('active');
        });

        i.addEventListener('mouseleave', () => {
            speDescription[index].classList.remove('active');
            speHeader[index].classList.remove('active');
        });

    });

}

function ReviewsAnimation(){

    reviews[0].classList.add('active');

    setInterval(() => {

        reviews[currentReview].classList.remove('active');

        currentReview++;

        if(currentReview >= reviews.length){
            currentReview = 0;
        }

        reviews[currentReview].classList.add('active');

    }, 10000);

}