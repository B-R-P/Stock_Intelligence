import '@kitajs/html/register.js'
export default Html.compile((props: Html.PropsWithChildren<{title:string}>)=>{
    const loading = `
    :root {
        --loader-size: 64px;
        --border-width: 3px;
        --border-color: #000000;
        --animation-duration: 1s;
    }

    .loader-wrapper {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
    }

    .loader {
        position: relative;
        width: var(--loader-size);
        height: var(--loader-size);
        border-radius: 50%;
        perspective: 800px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }

    .inner {
        position: absolute;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
    }

    .inner.one {
        left: 0%;
        top: 0%;
        animation: rotate-one var(--animation-duration) linear infinite;
        border-bottom: var(--border-width) solid var(--border-color);
    }

    .inner.two {
        right: 0%;
        top: 0%;
        animation: rotate-two var(--animation-duration) linear infinite;
        border-right: var(--border-width) solid var(--border-color);
    }

    .inner.three {
        right: 0%;
        bottom: 0%;
        animation: rotate-three var(--animation-duration) linear infinite;
        border-top: var(--border-width) solid var(--border-color);
    }

    @keyframes rotate-one {
        0% {
            transform: rotateX(35deg) rotateY(-45deg) rotateZ(0deg);
        }
        100% {
            transform: rotateX(35deg) rotateY(-45deg) rotateZ(360deg);
        }
    }

    @keyframes rotate-two {
        0% {
            transform: rotateX(50deg) rotateY(10deg) rotateZ(0deg);
        }
        100% {
            transform: rotateX(50deg) rotateY(10deg) rotateZ(360deg);
        }
    }

    @keyframes rotate-three {
        0% {
            transform: rotateX(35deg) rotateY(55deg) rotateZ(0deg);
        }
        100% {
            transform: rotateX(35deg) rotateY(55deg) rotateZ(360deg);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .loader, .inner {
            animation: none;
        }
    }

    .loading-text {
        margin-top: 10px;
        font-size: 16px;
        color: #333;
    }

    `
    const tooltip = `
    [data-tooltip] {
        position: relative;
        cursor: help;
    }
    [data-tooltip]:hover::after {
        display: block;
        position: fixed;
        content: attr(data-tooltip);
        opacity: 0.9;
        font-size: 0.9em;
        font-weight: normal;
        font-family: Arial, sans-serif; /* Use a widely supported font family */
        background: #f0f0f0;
        color: #333; /* Darker text color for better contrast */
        border-radius: 4px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        white-space: nowrap;
        pointer-events: none;
        z-index: 9999;
        transform: translate(0%, -100%);
    }
    dialog {
        pointer-events: none;
        opacity: 0;
        transition: all 0.3s;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transform: scale(0.1)
    }
    dialog[open] {
        opacity: 1;
        transform: scale(1);
        pointer-events: inherit;
    }`
    return (
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta http-equiv="X-UA-Compatible" content="IE=edge" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link rel="icon" type="image/x-icon" href="/favicon.ico"></link>
            <script src="https://cdn.tailwindcss.com"></script>
            <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
            <script src="https://unpkg.com/htmx.org@1.9.12" integrity="sha384-ujb1lZYygJmzgSwoxRggbCHcjc0rB2XoQrxeTUQyRjrOnlCoYta87iKBWq3EsdM2" crossorigin="anonymous"></script>
			<title safe>{props.title}</title>
            <style>{`
                ${loading}
                ${tooltip}
            `}</style>
        </head>
        <body class="container" >
            {props.children}
        </body>
        </html>
    )
})