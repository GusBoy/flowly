FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["Flowly.Ingestion/Flowly.Ingestion.csproj", "Flowly.Ingestion/"]
COPY ["Flowly.ServiceDefaults/Flowly.ServiceDefaults.csproj", "Flowly.ServiceDefaults/"]
RUN dotnet restore "Flowly.Ingestion/Flowly.Ingestion.csproj"
COPY . .
RUN dotnet publish "Flowly.Ingestion/Flowly.Ingestion.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Flowly.Ingestion.dll"]
