const canvas = document.getElementById("display");
const ctx = canvas.getContext("2d");

const background = new Image();

async function init()
{
    //load background
    await new Promise(r => {background.onload=r; background.src="./images/room/bgDark.png"});

    requestAnimationFrame(main);
}


function main()
{
    //draw background
    ctx.drawImage(background, 0, 0);

    requestAnimationFrame(main);
}


document.addEventListener("DOMContentLoaded", () => {
    init();
});