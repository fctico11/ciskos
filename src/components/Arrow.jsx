const paths = {
    left: 'M19 12H5m6-6-6 6 6 6',
    right: 'M5 12h14m-6-6 6 6-6 6',
    down: 'M12 5v14m-6-6 6 6 6-6',
    'up-right': 'M6 18 18 6M8 6h10v10',
};

export default function Arrow({ direction }) {
    return (
        <svg aria-hidden="true" focusable="false" width="1em" height="1em"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="inline-block shrink-0 align-[-0.125em]">
            <path d={paths[direction]} />
        </svg>
    );
}
