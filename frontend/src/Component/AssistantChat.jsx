
import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  MapPin,
  Users,
  Home,
  ExternalLink,
  Globe,
} from "lucide-react";

import { authDataContext } from "../Context/AuthContext";

const cleanAssistantResponse = (text) => {
  if (!text) return "";
  return text.replace(/\*\*/g, "").replace(/\*/g, "").trim();
};

function AssistantChat() {
  const { serverUrl } = useContext(authDataContext);
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your Stayora travel assistant. Tell me where you'd like to go, your budget, or what kind of stay you're looking for. I'll help you find the perfect place!",
      properties: [],
      externalSearch: null,
      placeRecommendations: [],
    },
  ]);

  const [conversationId, setConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const suggestions = [
    "Find me a villa in Goa",
    "Show me stays in Manali",
    "Find a budget-friendly apartment",
  ];

  const handleSend = async (text = input) => {
    const message = text.trim();

    if (!message || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message,
        properties: [],
        externalSearch: null,
        placeRecommendations: [],
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${serverUrl}/api/assistant/message`,
        {
          message,
          conversationId,
        },
        {
          withCredentials: true,
        }
      );

      const {
        assistantResponse,
        conversationId: newConversationId,
        properties = [],
        externalSearch = null,
        placeRecommendations = [],
      } = response.data;

      if (newConversationId) {
        setConversationId(newConversationId);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: cleanAssistantResponse(assistantResponse),
          properties: Array.isArray(properties) ? properties : [],
          externalSearch,
          placeRecommendations: Array.isArray(placeRecommendations)
            ? placeRecommendations
            : [],
        },
      ]);
    } catch (error) {
      console.error("Assistant error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't process your request right now. Please try again.",
          properties: [],
          externalSearch: null,
          placeRecommendations: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const openProperty = (propertyId) => {
    if (!propertyId) return;

    setIsOpen(false);
    navigate(`/property-details/${propertyId}`);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF385C] text-white shadow-xl transition hover:scale-110 hover:bg-[#E61E4D]"
        >
          <MessageCircle size={25} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[540px] max-h-[85vh] w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-[#FF385C] p-4 text-white">
            <div>
              <h2 className="text-lg font-semibold">
                Stayora Assistant
              </h2>
              <p className="text-xs text-white/90">
                Your personal travel companion
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 transition hover:bg-white/20"
            >
              <X size={22} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[95%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-[#FF385C] text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-6">
                    {message.content}
                  </p>

                  {/* Stayora Property Cards */}
                  {message.role === "assistant" &&
                    message.properties?.length > 0 && (
                      <div className="mt-3 space-y-3">
                        {message.properties.map((property) => (
                          <div
                            key={property.id}
                            onClick={() => openProperty(property.id)}
                            className="cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
                          >
                            {property.images?.length > 0 ? (
                              <img
                                src={property.images[0]}
                                alt={property.title}
                                className="h-36 w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-36 items-center justify-center bg-gray-100 text-gray-400">
                                <Home size={38} />
                              </div>
                            )}

                            <div className="p-3">
                              <h3 className="font-semibold text-gray-900">
                                {property.title}
                              </h3>

                              <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                                <MapPin size={13} />
                                {property.location}
                              </div>

                              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Users size={13} />
                                  {property.maxGuests} guests
                                </span>

                                <span className="flex items-center gap-1">
                                  <Home size={13} />
                                  {property.propertyType}
                                </span>
                              </div>

                              {property.description && (
                                <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-600">
                                  {property.description}
                                </p>
                              )}

                              {property.amenities?.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {property.amenities
                                    .slice(0, 4)
                                    .map((amenity, i) => (
                                      <span
                                        key={i}
                                        className="rounded-full bg-rose-50 px-2 py-1 text-[10px] text-[#FF385C]"
                                      >
                                        {amenity}
                                      </span>
                                    ))}
                                </div>
                              )}

                              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                                <p className="font-semibold text-gray-900">
                                  ₹{property.pricePerNight}
                                  <span className="text-xs font-normal text-gray-500">
                                    {" "}/ night
                                  </span>
                                </p>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openProperty(property.id);
                                  }}
                                  className="rounded-lg bg-[#FF385C] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#E61E4D]"
                                >
                                  Book on Stayora
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Places to Explore Cards */}
                  {message.role === "assistant" &&
                    message.placeRecommendations?.length > 0 && (
                      <div className="mt-4 space-y-3">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            Places to Explore
                          </h3>
                          <p className="mt-1 text-xs text-gray-500">
                            Discover interesting places around your destination.
                          </p>
                        </div>

                        {message.placeRecommendations.map((place, i) => (
                          <div
                            key={`${place.name}-${i}`}
                            className="rounded-xl border border-gray-200 bg-white p-3"
                          >
                            <div className="flex items-start gap-2">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-[#FF385C]">
                                <MapPin size={18} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <h4 className="text-sm font-semibold text-gray-900">
                                  {place.name}
                                </h4>

                                <p className="mt-1 text-xs text-[#FF385C]">
                                  {place.category}
                                </p>
                              </div>
                            </div>

                            {place.description && (
                              <p className="mt-2 text-xs leading-5 text-gray-600">
                                {place.description}
                              </p>
                            )}

                            <a
                              href={place.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2.5 text-xs font-medium text-[#FF385C] transition hover:bg-rose-100"
                            >
                              View on Google Maps
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        ))}

                        <p className="text-center text-[10px] leading-4 text-gray-400">
                          AI-generated suggestions. Check current location,
                          hours and other details on Google Maps.
                        </p>
                      </div>
                    )}

                  {/* External Accommodation Search Card */}
                  {message.role === "assistant" &&
                    message.externalSearch?.searchUrl && (
                      <div className="mt-3 overflow-hidden rounded-xl border border-gray-200 bg-white">

                        <div className="flex items-center gap-2 border-b border-gray-100 p-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-[#FF385C]">
                            <Globe size={19} />
                          </div>

                          <div>
                            <h3 className="text-sm font-semibold text-gray-900">
                              Explore External Stays
                            </h3>
                            <p className="text-xs text-gray-500">
                              Find more accommodation options
                            </p>
                          </div>
                        </div>

                        <div className="p-3">
                          <div className="flex items-center gap-1 text-sm font-medium text-gray-800">
                            <MapPin size={15} className="text-[#FF385C]" />
                            {message.externalSearch.location}
                          </div>

                          <p className="mt-2 text-xs leading-5 text-gray-500">
                            Explore hotels, villas, apartments and other stays
                            through Google Maps.
                          </p>

                          <a
                            href={message.externalSearch.searchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF385C] px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#E61E4D]"
                          >
                            Explore External Stays
                            <ExternalLink size={14} />
                          </a>

                          <p className="mt-2 text-center text-[10px] leading-4 text-gray-400">
                            External results are provided by Google Maps.
                            Check prices, availability and booking details
                            directly with the provider.
                          </p>
                        </div>
                      </div>
                    )}
                </div>
              </div>
            ))}

            {/* Loading Animation */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF385C]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF385C] [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF385C] [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            {/* Suggested Questions */}
            {messages.length === 1 && !isLoading && (
              <div className="space-y-2 pt-2">
                <p className="text-xs font-medium text-gray-500">
                  Try asking:
                </p>

                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(suggestion)}
                    className="block w-full rounded-xl border border-rose-100 bg-white px-3 py-2 text-left text-xs text-[#FF385C] transition hover:bg-rose-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Message Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex shrink-0 items-center gap-2 border-t border-gray-100 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about your next trip..."
              className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#FF385C]"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF385C] text-white transition hover:bg-[#E61E4D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default AssistantChat;
