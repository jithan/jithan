document.getElementById('download-pdf').addEventListener('click', () => {
    const resume = document.querySelector('.resume');
    html2pdf().from(resume).save('resume.pdf');
});