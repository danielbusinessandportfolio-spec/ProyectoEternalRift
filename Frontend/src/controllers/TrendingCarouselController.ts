export function initCarouselController(
    containerSelector: string,
    imagesCount: number,
    onChange: (index: number) => void
): void {

    const container = document.querySelector(containerSelector)

    if (!container) return

    const root = container

    let currentImage = 0

    // ----------------------------
    // LOGICA MOVIMIENTO
    // ----------------------------

    function nextImage(): void {

        currentImage =
            currentImage === imagesCount - 1
                ? 0
                : currentImage + 1

        sync()
    }

    function previousImage(): void {

        currentImage =
            currentImage === 0
                ? imagesCount - 1
                : currentImage - 1

        sync()
    }

    function goTo(index: number): void {

        currentImage = index

        sync()
    }

    function sync(): void {
        updateActiveDot()
        onChange(currentImage)
    }

    // ----------------------------
    // UI UPDATE
    // ----------------------------

    function updateActiveDot(): void {

        const dots = root.querySelectorAll<HTMLElement>(".dot-image")

        dots.forEach((dot, index) => {

            if (index === currentImage) {
                dot.classList.add("active")
            } else {
                dot.classList.remove("active")
            }

        })

    }

    // ----------------------------
    // EVENTS
    // ----------------------------

    root.addEventListener("click", (e) => {

        const target = e.target as HTMLElement

        const right = target.closest(".arrow-right")
        const left = target.closest(".arrow-left")
        const dot = target.closest(".dot-image")

        if (right) {
            nextImage()
            return
        }

        if (left) {
            previousImage()
            return
        }

        if (dot) {

            const dots = Array.from(
                root.querySelectorAll<HTMLElement>(".dot-image")
            )

            const index = dots.indexOf(dot as HTMLElement)

            goTo(index)
        }

    })

}