import { Link, useParams } from "react-router-dom";

const notesData = [
    {
        id: 1,
        title: "HTML Basics",
        category: "Frontend",
        content: `
HTML is the structure of web pages.

Common tags:
- <div>
- <p>
- <h1>

HTML defines the layout of your content.
    `,
    },
    {
        id: 2,
        title: "CSS Flexbox",
        category: "Frontend",
        content: `
Flexbox helps in layout design.

Key properties:
- display: flex
- justify-content
- align-items

Used for responsive layouts.
    `,
    },
];

function NoteDetails() {
    const { id } = useParams();
    const note = notesData.find((n) => n.id === Number(id));

    if (!note) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-20">
                <h1 className="text-3xl font-black text-main">Note not found</h1>
                <Link to="/notes" className="mt-4 inline-block text-blue-400">
                    Back to Notes
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-12">

            {/* Back */}
            <Link to="/notes" className="text-sm text-blue-400">
                ← Back to Notes
            </Link>

            {/* Header */}
            <div className="mt-6">
                <p className="text-sm text-blue-400 font-semibold">
                    {note.category}
                </p>

                <h1 className="mt-2 text-3xl md:text-5xl font-black text-main">
                    {note.title}
                </h1>
            </div>

            {/* Content */}
            <div className="mt-8 rounded-3xl border border-theme bg-soft p-6 leading-7 text-muted whitespace-pre-line">
                {note.content}
            </div>

        </div>
    );
}

export default NoteDetails;