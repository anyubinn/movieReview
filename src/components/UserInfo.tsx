'use client'

import {useState} from "react";
import ReactModal from "react-modal";
import {UserInfoProps} from "@/types/user";
import CardList from "@/components/CardList";
import {modalStyles} from "@/styles/modalStyles";
import styles from "@/styles/UserInfo.module.css";
import ProfileForm from "@/components/ProfileForm";
import MyCommentList from "@/components/MyCommentList";
import Pagination from "@/components/Pagination";

export default function UserInfo({user, reviews, paginationInfo, movies}: UserInfoProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [change, setChange] = useState('reviewContents');

    function showContents() {
        if (change === 'reviewContents') {
            return (
                <div>
                    <MyCommentList reviews={reviews} userRole={user.role} />
                    {paginationInfo.totalReviewCount !== 0 && <Pagination pageNum={paginationInfo.page} take={paginationInfo.take} totalCount={paginationInfo.totalReviewCount} pathName={paginationInfo.pathName} />}
                </div>
            )
        } else if (change === 'likeContents') {
            return (
                <div>
                    <CardList movies={movies} />
                    {paginationInfo.totalLikeMovieCount !== 0 && <Pagination pageNum={paginationInfo.page} take={paginationInfo.take} totalCount={paginationInfo.totalLikeMovieCount} pathName={paginationInfo.pathName} />}
                </div>
            )
        }
    }

    return (
        <div>
            <div className={styles.userInfo}>
                {user.userProfile ? <img src={user.userProfile} className={styles.profile}/> :
                    <img src="/img/profile.png" className={styles.profile}/>}
                <p>{user.nickname}</p>
                <button className={styles.profileBtn} onClick={() => setIsOpen(true)} type="button">SELECT NEW PROFILE
                    IMAGE
                </button>
                <ReactModal isOpen={isOpen}
                            onRequestClose={() => setIsOpen(false)}
                            ariaHideApp={false}
                            style={modalStyles}>
                    <ProfileForm userId={user.id} userProfile={user.userProfile} onClose={() => setIsOpen(false)}/>
                </ReactModal>
            </div>
            <div className={styles.myMovieInfo}>
                <button onClick={() => setChange('reviewContents')}>Reviews</button>
                <button onClick={() => setChange('likeContents')}>Likes</button>
            </div>
            <div className={styles.myContents}>
                {showContents()}
            </div>
        </div>
    );
};