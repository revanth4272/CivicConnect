import {
  FaBullhorn,
  FaCheckCircle,
  FaClipboardList,
  FaDonate,
  FaBell
} from "react-icons/fa";

function NotificationDropdown({

  notifications,

  handleRead,

  closeDropdown

}) {

  const getIcon = (type) => {

    switch (type) {

      case "complaint":

        return (

          <div
            className="
              w-10
              h-10
              rounded-full
              bg-orange-100
              flex
              items-center
              justify-center
            "
          >
            <FaClipboardList className="text-orange-600" />
          </div>

        );

      case "campaign":

        return (

          <div
            className="
              w-10
              h-10
              rounded-full
              bg-blue-100
              flex
              items-center
              justify-center
            "
          >
            <FaBullhorn className="text-blue-600" />
          </div>

        );

      case "donation":

        return (

          <div
            className="
              w-10
              h-10
              rounded-full
              bg-green-100
              flex
              items-center
              justify-center
            "
          >
            <FaDonate className="text-green-600" />
          </div>

        );

      default:

        return (

          <div
            className="
              w-10
              h-10
              rounded-full
              bg-purple-100
              flex
              items-center
              justify-center
            "
          >
            <FaBell className="text-purple-600" />
          </div>

        );

    }

  };

  const timeAgo = (date) => {

    const seconds = Math.floor(

      (new Date() - new Date(date)) / 1000

    );

    const intervals = [

      { label: "year", seconds: 31536000 },

      { label: "month", seconds: 2592000 },

      { label: "day", seconds: 86400 },

      { label: "hour", seconds: 3600 },

      { label: "minute", seconds: 60 }

    ];

    for (const interval of intervals) {

      const count = Math.floor(

        seconds / interval.seconds

      );

      if (count >= 1) {

        return `${count} ${interval.label}${

          count > 1 ? "s" : ""

        } ago`;

      }

    }

    return "Just now";

  };

  return (

    <div

      className="
        absolute
        right-0
        mt-4
        w-[360px]
        sm:w-[420px]
        bg-white
        rounded-3xl
        shadow-2xl
        border
        border-[#E6ECE3]
        overflow-hidden
        z-[999]
      "

    >

      {/* Header */}

      <div

        className="
          px-6
          py-5
          border-b
          border-[#E6ECE3]
          flex
          justify-between
          items-center
        "

      >

        <div>

          <h2

            className="
              text-lg
md:text-xl
              font-bold
              text-[#2D3A2E]
            "

          >

            Notifications

          </h2>

          <p

            className="
              text-sm
              md:text-base
              text-gray-500
            "

          >

            Latest updates

          </p>

        </div>

        <button

          onClick={closeDropdown}

          className="
            text-gray-400
            hover:text-black
            text-lg
md:text-xl
          "

        >

          ✕

        </button>

      </div>

      {/* Empty State */}

      {

        notifications.length === 0 && (

          <div

            className="
              py-16
              px-4
md:px-6
lg:px-8
              text-center
            "

          >

            <FaBell

              className="
                mx-auto
                text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl
                text-gray-300
              "

            />

            <p

              className="
                mt-5
                text-sm
                md:text-base
                text-gray-500
              "

            >

              No notifications yet.

            </p>

          </div>

        )

      }

      {/* Notifications */}

      <div

        className="
          max-h-[500px]
          overflow-y-auto
        "

      >

        {

          notifications.map(

            (notification) => (

              <div

                key={notification.id}

                onClick={() =>

                  handleRead(

                    notification.id

                  )

                }

                className={`
                  flex
                  gap-4
                  px-6
                  py-5
                  cursor-pointer
                  transition
                  border-b
                  border-[#F1F4EF]

                  ${
                    notification.is_read

                      ? "bg-white"

                      : "bg-[#F5FBF5]"

                  }

                  hover:bg-[#EEF7F0]
                `}

              >

                {getIcon(notification.type)}

                <div className="flex-1">

                  <h3

                    className="
                      font-semibold
                      text-[#2D3A2E]
                    "

                  >

                    {notification.title}

                  </h3>

                  <p

                    className="
                      text-sm
                      text-gray-600
                      mt-1
                      leading-6
                    "

                  >

                    {notification.message}

                  </p>

                  <div

                    className="
                      flex
                      justify-between
                      items-center
                      mt-3
                    "

                  >

                    <span

                      className="
                        text-xs
                        text-gray-400
                      "

                    >

                      {

                        timeAgo(

                          notification.created_at

                        )

                      }

                    </span>

                    {

                      !notification.is_read && (

                        <span

                          className="
                            flex
                            items-center
                            gap-1
                            text-xs
                            text-green-600
                            font-semibold
                          "

                        >

                          <FaCheckCircle />

                          New

                        </span>

                      )

                    }

                  </div>

                </div>

              </div>

            )

          )

        }

      </div>

    </div>

  );

}

export default NotificationDropdown;