import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { api } from "@/lib/axios";

export interface PublicPackage {
  id: string;
  name: string;
  description: string | null;
  price: number;
  discount_price: number | null;
  ticket_amount: number;
  thumbnail_url: string | null;
}

export interface GetPublicPackagesResponse {
  meta: {
    status: string;
    statusCode: number;
    message: string;
    timestamp: string;
  };
  data: PublicPackage[];
}

export const GetPublicPackagesHandler = async (): Promise<GetPublicPackagesResponse> => {
  const { data } = await api.get<GetPublicPackagesResponse>(
    "/v2/public/packages",
  );

  return data;
};

export const useGetPublicPackages = (options?:
  Partial<UseQueryOptions<GetPublicPackagesResponse, AxiosError>>) =>
  useQuery({
    queryKey: ["public-packages"],
    queryFn: GetPublicPackagesHandler,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
