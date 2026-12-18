export const StatCard = ({
    className = "",
    number,
    icon,
    title
}) => {
    return (
        <article className={`stat-card ${className}`}>


            <div className="stat-card-info">
                <h2>{number}</h2>
                <p>{title}</p>
            </div>

            {icon}

        </article>
    );
};