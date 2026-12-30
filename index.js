const canvas = document.getElementById("display");
const ctx = canvas.getContext("2d");

const background = new Image();
const icon = new Image()

async function init()
{
    //load background
    await new Promise(r => {background.onload=r; background.src="./images/room/bgDark.png"});
    //load icon
    await new Promise(r => {icon.onload=r; icon.src="./images/icon/favicon.png"});

    requestAnimationFrame(main);
}


function main()
{
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    //draw background
    ctx.drawImage(background, 0, 0);

    //draw icon
    ctx.drawImage(icon, 50, 140);

    requestAnimationFrame(main);
}


document.addEventListener("DOMContentLoaded", () => {
    init();
});