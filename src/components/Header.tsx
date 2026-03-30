import Link from "next/link";
import {getUser} from "@/server/dal";
import {signOut} from "@/actions/auth";
import {HeaderProps} from "@/types/header";
import styles from "@/styles/Header.module.css";
import HeaderSearch from "@/components/HeaderSearch";

export default async function Header({showSearch}: HeaderProps) {
    const user = await getUser();
    return (
        <div className={styles.header}>
            <h1>
                <Link href="/">Movie</Link>
            </h1>
            <div className={styles.middle}>
                {user? (
                    <>
                        <div>
                            {user.userProfile ? <img src={user.userProfile} alt={"프로필 이미지"} className={styles.profile} /> : <img src="/img/profile.png" className={styles.profile} /> }
                        </div>
                        <p>
                            <Link href="/profile">{user.nickname}</Link>
                        </p>
                        {user.role === 'ADMIN' && (
                            <p>
                                <Link href="/admin/movie">ADD MOVIE</Link>
                            </p>
                        )}
                        <button onClick={signOut} className={styles.signOutBtn}><p>SIGN OUT</p></button>
                    </>
                ) : (
                    <>
                        <p>
                            <Link href="/signin">SIGN IN</Link>
                        </p>
                        <p>
                            <Link href="/signup">CREATE ACCOUNT</Link>
                        </p>
                    </>
                )}
            </div>
            {showSearch && <HeaderSearch/>}
        </div>
    );
}