import { useRef } from "react"

export default function ScrollToSection() {
    const data = [
        {
            label: "first card",
            style: {
                width: '100%',
                hieght: '600px',
                background: 'red'
            }
        },

        {
            label: "Second card",
            style: {
                width: '100%',
                hieght: '600px',
                background: 'blue'
            }

        },
        {
            label: "Third card",
            style: {
                width: '100%',
                hieght: '600px',
                background: 'purple'
            }

        },
        {
            label: "Fourth card",
            style: {
                width: '100%',
                hieght: '600px',
                background: 'grey'
            }
        },
        {
            label: "Fifth card",
            style: {
                width: '100%',
                hieght: '600px',
                background: 'pink'
            }
        }

    ]

    const ref = useRef()

    function handleScrollToSection() {

        let position = ref.current.getBoundingClientRect().top

        window.scrollTo({
            top: position,
            behavior: "smooth"
        })
    }

    return <>
        <h1>Scroll To Particular Section</h1>
        <button onClick={() => handleScrollToSection()}>Click to Scroll</button>

        {
            data.map((item, index) =>
                <div style={{
                    backgroundColor: item.style.background,
                    width: item.style.width,
                    height: item.style.hieght,
                    textAlign: 'center'
                }}
                    className=""
                    key={index}
                    ref={index == 3 ? ref : null}

                >
                    {item.label} {index} {console.log(ref)}
                </div>

            )
        }
    </>
}