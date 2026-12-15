import { useMemo, type JSX } from "react";
import { FiFileText, FiFolder, FiActivity, FiUser } from "react-icons/fi";
import { Tabs, type TabItem } from "@/shared/ui";
import { EditProfileModal } from "@/features/profile/components/EditProfileModal";
import { useProfilePage } from "@/features/profile/hooks/useProfilePage";
import { ProfileHeader } from "@/features/profile/components/profile-page/ProfileHeader";
import { ProfileHeaderSkeleton } from "@/features/profile/components/profile-page/ProfileHeaderSkeleton";
import { ProfileArticlesTab } from "@/features/profile/components/profile-page/ProfileArticlesTab";
import { ProfileResourcesTab } from "@/features/profile/components/profile-page/ProfileResourcesTab";
import { ProfileActivityTab } from "@/features/profile/components/profile-page/ProfileActivityTab";
import { ProfileAboutTab } from "@/features/profile/components/profile-page/ProfileAboutTab";
import type { ProfileTab } from "@/features/profile/types/profile.types";

export default function ProfilePage(): JSX.Element {
  const page = useProfilePage();
  const { websiteUrl: website, githubUrl: github, xUrl: twitter, linkedInUrl } = page.links;
  const { articlesCount, resourcesCount } = page;

  const profileTabs: TabItem[] = useMemo(
    () => [
      {
        id: "articles",
        label: "Articles",
        count: articlesCount,
        icon: <FiFileText className="w-4 h-4" />,
      },
      {
        id: "resources",
        label: "Resources",
        count: resourcesCount,
        icon: <FiFolder className="w-4 h-4" />,
      },
      { id: "activity", label: "Activity", icon: <FiActivity className="w-4 h-4" /> },
      { id: "about", label: "About", icon: <FiUser className="w-4 h-4" /> },
    ],
    [articlesCount, resourcesCount],
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 font-inter">
      {page.isLoading ? (
        <ProfileHeaderSkeleton />
      ) : (
        <ProfileHeader
          avatarUrl={page.avatarUrl}
          displayName={page.displayName}
          username={page.username}
          bio={page.bio}
          location={page.location}
          website={website}
          github={github}
          twitter={twitter}
          linkedInUrl={linkedInUrl}
          isOwnProfile={page.isOwnProfile}
          isFollowing={page.isFollowing}
          isFollowLoading={page.isFollowLoading}
          onFollowToggle={page.handleFollowToggle}
          onShare={page.handleShare}
          onMessage={page.handleMessage}
          followersCount={page.followersCount}
          followingCount={page.followingCount}
          articlesCount={articlesCount}
          resourcesCount={resourcesCount}
        />
      )}

      <Tabs
        value={page.activeTab}
        onChange={(val) => page.setActiveTab(val as ProfileTab)}
        items={profileTabs}
        variant="line"
      />

      <section aria-label="Profile content" className="pt-2">
        {page.activeTab === "articles" && (
          <ProfileArticlesTab
            isLoading={page.isLoading}
            articles={page.articles}
            displayName={page.displayName}
            avatarUrl={page.avatarUrl}
            authorRole={page.profile?.role as string | undefined}
            isOwnProfile={page.isOwnProfile}
          />
        )}

        {page.activeTab === "resources" && (
          <ProfileResourcesTab
            isLoading={page.isLoading}
            resources={page.resources}
            isOwnProfile={page.isOwnProfile}
            displayName={page.displayName}
            onLiveCounts={page.resourceActions.handleLiveResourceCounts}
            onResourceClick={page.handleResourceClick}
            onUpvote={page.resourceActions.handleResourceUpvote}
            onDownvote={page.resourceActions.handleResourceDownvote}
            onBookmark={page.resourceActions.handleResourceBookmark}
          />
        )}

        {page.activeTab === "activity" && (
          <ProfileActivityTab
            isActivityLoading={page.isActivityLoading}
            visibleActivities={page.visibleActivities}
            isOwnProfile={page.isOwnProfile}
            displayName={page.displayName}
          />
        )}

        {page.activeTab === "about" && (
          <ProfileAboutTab
            displayName={page.displayName}
            bio={page.bio}
            isOwnProfile={page.isOwnProfile}
            onEditProfile={() => page.setIsEditProfileOpen(true)}
            website={website}
            github={github}
            twitter={twitter}
            linkedInUrl={linkedInUrl}
          />
        )}
      </section>

      <EditProfileModal
        open={page.isEditProfileOpen}
        onClose={() => page.setIsEditProfileOpen(false)}
        profile={page.profile}
        onUpdated={(updated) => page.setProfile((prev) => ({ ...prev, ...updated }))}
      />
    </div>
  );
}
