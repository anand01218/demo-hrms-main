import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useRouter } from 'next/navigation';
import avatarImg from "../../../../../public/assets/images/avatar/avatar.png";
import UserIcon from '@/svg/header-svg/Profile/UserIcon';
import ChatIcon from '@/svg/header-svg/Profile/ChatIcon';
import EmailIcon from '@/svg/header-svg/Profile/EmailIcon';
import AddAccountIcon from '@/svg/header-svg/Profile/AddAccountIcon';
import LogOut from '@/svg/header-svg/Profile/LogOut';
import { useLogoutMutation } from '@/redux/api/authAction';
//types
type TUserProps={
    handleShowUserDrowdown:()=>void;
    isOpenUserDropdown:boolean;
}

const HeaderUserProfile = ({handleShowUserDrowdown, isOpenUserDropdown}:TUserProps) => {
    const router = useRouter();
    const [logout] = useLogoutMutation();

    const handleLogout = async () => {
        try {
            await logout({}).unwrap();
            router.push('/auth/login');
        } catch (error) {
            console.error('Logout failed:', error);
            router.push('/auth/login');
        }
    };

    return (
        <>
            <div className="nav-item relative">
                 {/* Clickable profile icon */}
                <Link id="userportfolio" href="#" onClick={handleShowUserDrowdown}>
                    <div className="user__portfolio">
                        <div className="user__portfolio-thumb">
                            <Image src={avatarImg} alt="img not found" />
                        </div>
                        <div className="user__content">
                            <h5>Jhon Smith</h5>
                            <span>online</span>
                        </div>
                    </div>
                </Link>
                {/* Conditional rendering of the dropdown */}
                {isOpenUserDropdown && (
                    <div className={`user__dropdown ${isOpenUserDropdown ? "user-enable" : " "}`}>
                    <ul>
                        <li>
                            <Link href="/hrm/employee-profile">
                            <UserIcon/>
                                Profile</Link>
                        </li>
                        <li>
                            <button onClick={handleLogout} className="flex items-center gap-2 w-full text-left">
                                <LogOut/>
                                Log Out
                            </button>
                        </li>
                    </ul>
                </div>
                )}
            </div>
        </>
    );
};

export default HeaderUserProfile;