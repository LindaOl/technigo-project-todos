export const ProgressCircle = ({ progress = 0 }) => {
    const radius = 30;
    const color = "#8050c8";
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - progress / 100);


    return (
        <div className="progress-circle">
            <svg width="70" height="70" viewBox="5 5 70 70">
                {/* Background circle */}
                <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="#d1d1d1"
                    strokeWidth="8"
                />

                {/* Progress circle */}
                <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                />

                {/* Percentage text */}
                <text
                    x="40"
                    y="44"
                    textAnchor="middle"
                    fontSize="1em"
                    fill={color}
                >
                    {progress}%
                </text>

            </svg>
        </div>
    );
};