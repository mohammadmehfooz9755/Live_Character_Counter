function setupCounter(textareaId, counterId) {
        const textarea = document.getElementById(textareaId);
        const counter = document.getElementById(counterId);
        textarea.addEventListener('input', () => {
            counter.textContent = textarea.value.length;
        });
    }

    setupCounter('textarea1', 'count1');
    setupCounter('textarea2', 'count2');