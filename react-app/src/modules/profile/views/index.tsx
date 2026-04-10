import React from 'react'
import ProfileCard from 'modules/cards/views/components/ProfileCard'
import EditProfileForm from './components/EditProfileForm'
import PrimaryIndicator from './components/PrimaryIndicator'
import ProgressTrack from './components/ProgressTrack'
import WarningIndicator from './components/WarningIndicator'

const Profile: React.FC = () => {
  const avatarUrl = 'https://joeschmoe.io/api/v1/random'
  const avatarBackgroundUrl = 'https://via.placeholder.com/400x200'

  return (
    <div>
      <div className="background-url bg-top bg-cover pt-[100px] pb-[330px] md:pb-[250px] lg:pt-[155px] lg:pb-[272px] relative bg-gradient-to-r from-indigo-410 to-indigo-450">
        <span className="absolute block w-full inset-0 opacity-90 bg-gradient-to-r from-dark to-dark-100"></span>
        <div className="w-full px-4 lg:px-7.5 lg:max-w-[42%] absolute top-[15%] lg:top-1/3 break-normal">
          <h1 className="text-white text-2.75 mb-2">Hello Admin</h1>
          <p className="text-white text-base mb-12 leading-[1.7]">
            This is your profile page. You can see the progress you've made with your work and manage
            your projects or assigned tasks
          </p>
        </div>
      </div>

      <div className="w-[93%] mx-auto grid grid-cols-1 gap-y-7 xl:w-[96%] xl:grid xl:grid-cols-3 xl:gap-7 mt-[-20%] md:mt-[-10%] lg:mt-[-5%]">
        <div className="col-span-2 col-left order-2 xl:order-none">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-7">
            <div className="col-span-3">
              <PrimaryIndicator />
            </div>
            <div className="col-span-3">
              <WarningIndicator />
            </div>
          </div>
          <div className="mt-7">
            <EditProfileForm />
          </div>
        </div>

        <div className="order-1 xl:order-none">
          <div className="grid grid-flow-row grid-cols-6 gap-7">
            <div className="col-span-6">
              <ProfileCard
                avatarImg={avatarUrl}
                backgroundImg={avatarBackgroundUrl}
                name="Admin"
                age={67}
                location="The Castle of Trujillo, Spain"
                friends={22}
                photos={10}
                comments={89}
                job="Solution Manager - Creative Tim Officer"
                degree="University of Computer Science"
              />
            </div>
            <div className="col-span-6">
              <ProgressTrack />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
