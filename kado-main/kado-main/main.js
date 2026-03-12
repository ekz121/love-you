onload = () =>{
        document.body.classList.remove("container");
        
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic) {
            bgMusic.play().catch(() => {
                document.body.addEventListener('click', () => {
                    bgMusic.play().catch(() => {});
                }, { once: true });
            });
        }
        
        const thrBtn = document.getElementById('thrBtn');
        const modal = document.getElementById('imageModal');
        const closeBtn = document.querySelector('.close');
        const downloadBtn = document.getElementById('downloadBtn');
        const thrImage = document.getElementById('thrImage');
        
        thrBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('show'), 10);
        });
        
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
                setTimeout(() => modal.style.display = 'none', 300);
            }
        });
        
        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.href = thrImage.src;
            link.download = 'THR.png';
            link.click();
        });
        
        const messageBtn = document.getElementById('messageBtn');
        const messageCard = document.getElementById('messageCard');
        const closeCard = document.querySelector('.close-card');
        
        messageBtn.addEventListener('click', () => {
            messageCard.classList.add('show');
        });
        
        closeCard.addEventListener('click', () => {
            messageCard.classList.remove('show');
        });
        
        messageCard.addEventListener('click', (e) => {
            if (e.target === messageCard) {
                messageCard.classList.remove('show');
            }
        });
        
        const tiktokBtn = document.getElementById('tiktokBtn');
        tiktokBtn.addEventListener('click', () => {
            window.open('https://sparkling-pastelito-e58bfa.netlify.app/', '_blank');
        });
        
        const backBtn = document.getElementById('backBtn');
        backBtn.addEventListener('click', () => {
            window.location.href = '../../index.html';
        });
};
