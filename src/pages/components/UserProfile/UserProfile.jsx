import style from "./UserProfile.module.css"

function UserProfile({ avatar, username, email, isVerified }) {
    return (
        <>
            <div className={style.container}>
                <div>
                    <img className={style.img} src={avatar} alt={username} />
                    <h3>{username}</h3>
                    <h4>{email}</h4>
                    {isVerified ? (
                        <p>✅</p>
                    ) : (
                        <p>Не подтвержден</p>
                    )}
                </div>

            </div>
        </>
    )
}

export default UserProfile