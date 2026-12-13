function Home(){
    return(
        <section id="Home" 
            className="mx-auto grid min-h-[calc(100vh-50rem)] max-w-7x1 grid-cols-1 items-center gap-12 px-8 py-16 md:grid-cols-2"
        >
            <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-amber-400">
                IT STUDENT · FULL-STACK DEVELOPER
                </p>

                <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight text-[#F2EBDD] sm:text-6xl lg:text-7xl">
                Building for the web, with an eye on what happens behind it.
                </h1>

                <p className="mt-6 max-w-lg text-base leading-7 text-stone-400">
                I'm Aldrian. I enjoy building web experiences and exploring the
                systems that make them work.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="#projects"
                    className="bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-300"
                >
                    Explore my projects
                </a>

                <a
                    href="#contact"
                    className="border border-stone-600 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:border-amber-400 hover:text-amber-400"
                >
                    Contact me
                </a>
                </div>
            </div>

            <div className="flex justify-center md:justify-end">
                <div className="flex aspect-[4/5] w-full max-w-md flex-col items-center justify-center border border-stone-800 bg-[#1B1B1B]">
                <span className="text-7xl font-semibold tracking-tighter text-amber-400">
                    AC.
                </span>
                <p className="mt-4 text-xs tracking-[0.3em] text-stone-500">
                    PORTRAIT PLACEHOLDER
                </p>
                </div>
            </div>
        </section>
    )
}

export default Home;