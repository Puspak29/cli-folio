export default function ResumePage() {
    return (
        <main className="min-h-[70vh] flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-5xl">
                <h1 className="text-3xl font-bold mb-6 text-center glow-text">Resume</h1>

                <div
                    className="bg-[color:var(--terminal-surface)] border rounded-md overflow-hidden"
                    style={{ borderColor: "var(--terminal-border)" }}
                >
                    <div className="w-full h-[70vh] md:h-[80vh]">
                        <iframe
                            src="/resume.pdf"
                            title="Resume PDF"
                            className="w-full h-full"
                            style={{ border: "none" }}
                        />

                        <p className="mt-4 text-[color:var(--terminal-white)]">
                            If your browser doesn&apos;t display PDFs, you can{" "}
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline"
                            >
                                open it directly
                            </a>
                            .
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex justify-center">
                    <a
                        href="/resume.pdf"
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-md font-mono"
                        style={{
                            background: "rgba(57,211,83,0.06)",
                            border: "1px solid rgba(57,211,83,0.2)",
                            color: "var(--terminal-green)",
                        }}
                    >
                        Download PDF
                    </a>
                </div>
            </div>
        </main>
    );
}