const panels = document.querySelectorAll('.panel')

panels.forEach((panel)=> {
    panel.addEventListener('click', () => { 
        removeActiveClasses()
        panel.classList.add('active') // if we put this without removing the previous active class then it expands it but not retrives it 
        
    })
})




// we create a function named removeactiveclasses to remove the active after going to another one
function removeActiveClasses() {
    // we loop through them and remove active classes 
      panels.forEach( panel => {
         panel.classList.remove('active')
      })
      
}
