import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = "R.B";
const eventsApi = createApi({
    reducerPath: "eventsApi",
    tagTypes: ["Events"],
    baseQuery: fetchBaseQuery({
        baseUrl: "https://adi-teacher-api.onrender.com",
        prepareHeaders: (header) => {
            header.set("x-api-key", API_KEY);
            return header;
        }
    }),
    endpoints: builder => ({
        getEvents: builder.query({
            query: () => "/events",
            providesTags: ["Events"]
        }),
        addEvent: builder.mutation({
            query: (newEvent) => ({
                url: "/events",
                method: "POST",
                body: newEvent
            }),
            invalidatesTags: ["Events"]
        })
    })
})
export default eventsApi;
export const { useGetEventsQuery, useAddEventMutation } = eventsApi;
