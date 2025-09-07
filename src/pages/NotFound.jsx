import React from 'react'

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
            <h1 className="text-7xl font-extrabold text-primary animate-float mb-4">404</h1>
            <p className="text-2xl md:text-3xl font-semibold mb-2 animate-fade-in">Page Not Found</p>
            <p className="mb-6 text-lg text-card-foreground animate-fade-in-delay-1">
                Oops! The page you are looking for does not exist.
            </p>
            <a
                href="/"
                className="px-6 py-2 bg-primary text-primary-foreground rounded shadow hover:bg-primary/80 transition animate-fade-in-delay-2"
            >
                Go Home
            </a>
        </div>
    )
}

export default NotFound

// errorboundary
