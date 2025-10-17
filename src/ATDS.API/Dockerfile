FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["src/ATDS.API/ATDS.API.csproj", "src/ATDS.API/"]
COPY ["src/ATDS.Core/ATDS.Core.csproj", "src/ATDS.Core/"]
COPY ["src/ATDS.Infrastructure/ATDS.Infrastructure.csproj", "src/ATDS.Infrastructure/"]
RUN dotnet restore "src/ATDS.API/ATDS.API.csproj"
COPY . .
WORKDIR "/src/src/ATDS.API"
RUN dotnet build "ATDS.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "ATDS.API.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "ATDS.API.dll"]
