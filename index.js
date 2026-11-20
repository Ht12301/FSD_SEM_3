function isvote(age){
    if(age>=18){
        document.getElementById('message').textContent = 'You are old enough to view the content.';
    } else {
        document.getElementById('message').textContent = 'You are not eligible to view the content.';
    }
}
isvote(24);