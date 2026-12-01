import MiniPanel from "/History/Mini-Panel/Mini-Panel_01.png";

export default function RightPanel() {
    return (
        <div className="panel-right">

            {/* Background Image */}
            <img
                className="panel-right-background"
                src={MiniPanel}
                alt="Mini Panel"
            />

            {/* Content Container */}
            <div className="panel-right-container">

                {/* Header */}
                <div className="right-top">
                    Centro de mando
                </div>

                {/* Main Content */}
                <div className="right-bottom">

                    {/* Left Section */}
                    <div className="right-bottom-left">

                        {/* Title */}
                        <div className="right-bottom-title">
                            Un Experimento Prohibido
                        </div>

                        {/* Description */}
                        <div className="right-bottom-text">
                            Descubre los secretos detras del
                            experimento que fracturo la realidad
                            y cambio el destino de todos
                        </div>

                    </div>

                    {/* Right Section */}
                    <div className="right-bottom-right">
                        {/* Future content */}
                    </div>

                </div>

            </div>

        </div>
    );
}