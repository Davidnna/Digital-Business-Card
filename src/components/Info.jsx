import image from "/image.png"
import email from "/email.png"
import linkedin from "/linkedin.png"

export default function Info() {
    return (
        <>
            <img src={image} alt="My Image" className="info-image" />
            <div className="card-container center">
                <h2>Laura Smith</h2>
                <h3>Frontend Developer</h3>
                <p><a href="">laurasmith.website</a></p>
                <div className="buttons">
                    <a href="" className="email">
                        <img src={email} alt="email icon" />
                        Email
                    </a>
                    <a href="" className="linkedin">
                        <img src={linkedin} alt="linkedin icon" />
                        LinkedIn
                    </a>
                </div>
            </div>
        </>
    )
}