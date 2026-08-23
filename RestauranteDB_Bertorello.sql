USE [RestauranteDB_Bertorello]
GO
/****** Object:  Table [dbo].[Pedidos]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Pedidos](
	[IdPedido] [int] IDENTITY(1,1) NOT NULL,
	[Mesa] [int] NOT NULL,
	[IdPlato] [int] NOT NULL,
	[Cantidad] [int] NOT NULL,
	[Estado] [nvarchar](20) NOT NULL,
	[FechaHora] [datetime2](7) NOT NULL,
	[Activo] [bit] NOT NULL,
 CONSTRAINT [PK_Pedidos] PRIMARY KEY CLUSTERED 
(
	[IdPedido] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
/****** Object:  Table [dbo].[Platos]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
CREATE TABLE [dbo].[Platos](
	[IdPlato] [int] IDENTITY(1,1) NOT NULL,
	[Nombre] [nvarchar](100) NOT NULL,
	[Precio] [decimal](12, 2) NOT NULL,
 CONSTRAINT [PK_Platos] PRIMARY KEY CLUSTERED 
(
	[IdPlato] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO
SET IDENTITY_INSERT [dbo].[Pedidos] ON 

INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (2, 3, 1, 2, N'Entregado', CAST(N'2026-08-10T12:30:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (3, 3, 8, 1, N'En preparación', CAST(N'2026-08-10T12:35:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (4, 5, 2, 1, N'En preparación', CAST(N'2026-08-10T13:10:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (5, 1, 4, 2, N'En preparación', CAST(N'2026-08-10T13:25:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (6, 7, 5, 1, N'Entregado', CAST(N'2026-08-10T20:15:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (7, 2, 3, 1, N'Entregado', CAST(N'2026-08-10T20:40:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (8, 2, 7, 2, N'Entregado', CAST(N'2026-08-10T21:05:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (9, 4, 2, 1, N'Pendiente', CAST(N'2026-08-12T12:10:00.0000000' AS DateTime2), 0)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (10, 4, 2, 1, N'Pendiente', CAST(N'2026-08-12T12:15:00.0000000' AS DateTime2), 0)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (11, 4, 2, 1, N'En preparación', CAST(N'2026-08-12T12:20:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (12, 4, 2, 1, N'Entregado', CAST(N'2026-08-12T12:25:00.0000000' AS DateTime2), 1)
INSERT [dbo].[Pedidos] ([IdPedido], [Mesa], [IdPlato], [Cantidad], [Estado], [FechaHora], [Activo]) VALUES (15, 6, 2, 3, N'Entregado', CAST(N'2026-08-23T12:50:35.7521866' AS DateTime2), 1)
SET IDENTITY_INSERT [dbo].[Pedidos] OFF
GO
SET IDENTITY_INSERT [dbo].[Platos] ON 

INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (1, N'Milanesa napolitana con papas', CAST(18500.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (2, N'Pizza muzzarella grande', CAST(16800.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (3, N'Empanadas de carne (docena)', CAST(14000.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (4, N'Sorrentinos de jamón y queso', CAST(19900.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (5, N'Asado para dos con guarnición', CAST(45000.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (6, N'Ensalada César', CAST(12300.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (7, N'Flan casero con dulce de leche', CAST(6500.00 AS Decimal(12, 2)))
INSERT [dbo].[Platos] ([IdPlato], [Nombre], [Precio]) VALUES (8, N'Gaseosa 1,5 L', CAST(4800.00 AS Decimal(12, 2)))
SET IDENTITY_INSERT [dbo].[Platos] OFF
GO
ALTER TABLE [dbo].[Pedidos] ADD  CONSTRAINT [DF_Pedidos_Estado]  DEFAULT (N'Pendiente') FOR [Estado]
GO
ALTER TABLE [dbo].[Pedidos] ADD  CONSTRAINT [DF_Pedidos_FechaHora]  DEFAULT (sysdatetime()) FOR [FechaHora]
GO
ALTER TABLE [dbo].[Pedidos] ADD  CONSTRAINT [DF_Pedidos_Activo]  DEFAULT ((1)) FOR [Activo]
GO
ALTER TABLE [dbo].[Pedidos]  WITH CHECK ADD  CONSTRAINT [FK_Pedidos_Platos] FOREIGN KEY([IdPlato])
REFERENCES [dbo].[Platos] ([IdPlato])
GO
ALTER TABLE [dbo].[Pedidos] CHECK CONSTRAINT [FK_Pedidos_Platos]
GO
/****** Object:  StoredProcedure [dbo].[usp_ActualizarPedido]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
create   PROCEDURE [dbo].[usp_ActualizarPedido]
    @IdPedido INT,
    @Cantidad INT,
    @Estado   NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @EstadoActual NVARCHAR(20);

    SELECT @EstadoActual = Estado
    FROM dbo.Pedidos
    WHERE IdPedido = @IdPedido;

    IF @EstadoActual IS NULL
        THROW 50002, 'El pedido indicado no existe.', 1;

    IF @EstadoActual = N'Entregado'
        THROW 50005, 'Un pedido entregado ya no se puede modificar.', 1;

    IF @Cantidad <= 0
        THROW 50004, 'La cantidad debe ser mayor a cero.', 1;

    IF @Estado NOT IN (N'Pendiente', N'En preparación', N'Entregado')
        THROW 50006, 'El estado indicado no es válido.', 1;

    UPDATE dbo.Pedidos
    SET Cantidad = @Cantidad,
        Estado   = @Estado
    WHERE IdPedido = @IdPedido;

    -- Devolvemos el pedido actualizado para refrescar la tarjeta
    SELECT
        PE.IdPedido  AS idPedido,
        PE.Mesa      AS mesa,
        PL.Nombre    AS plato,
        PE.Cantidad  AS cantidad,
        PL.Precio * PE.Cantidad AS importe,
        PE.Estado    AS estado
    FROM dbo.Pedidos AS PE
    INNER JOIN dbo.Platos AS PL ON PL.IdPlato = PE.IdPlato
    WHERE PE.IdPedido = @IdPedido;
END;
GO
/****** Object:  StoredProcedure [dbo].[usp_CrearPedido]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
create   PROCEDURE [dbo].[usp_CrearPedido]
    @Mesa     INT,
    @IdPlato  INT,
    @Cantidad INT
AS
BEGIN
    SET NOCOUNT ON;

    IF @Mesa <= 0
        THROW 50003, 'El número de mesa debe ser mayor a cero.', 1;

    IF @Cantidad <= 0
        THROW 50004, 'La cantidad debe ser mayor a cero.', 1;

    IF NOT EXISTS (SELECT 1 FROM dbo.Platos WHERE IdPlato = @IdPlato)
        THROW 50002, 'El plato indicado no existe.', 1;

    INSERT INTO dbo.Pedidos (Mesa, IdPlato, Cantidad)
    VALUES (@Mesa, @IdPlato, @Cantidad);

    SELECT SCOPE_IDENTITY() AS idPedido;
END;
GO
/****** Object:  StoredProcedure [dbo].[usp_EliminarPedido]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


-- =============================================
-- ELIMINAR PEDIDO
-- Ahora realiza borrado lógico
-- =============================================

CREATE   PROCEDURE [dbo].[usp_EliminarPedido]
    @IdPedido INT
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @EstadoActual NVARCHAR(20);
    DECLARE @Activo BIT;

    SELECT
        @EstadoActual = Estado,
        @Activo = Activo
    FROM dbo.Pedidos
    WHERE IdPedido = @IdPedido;

    IF @EstadoActual IS NULL OR @Activo = 0
        THROW 50002, 'El pedido indicado no existe.', 1;

    IF @EstadoActual <> N'Pendiente'
        THROW 50007, 'Solo se pueden cancelar pedidos pendientes.', 1;

    UPDATE dbo.Pedidos
    SET Activo = 0
    WHERE IdPedido = @IdPedido;
END;
GO
/****** Object:  StoredProcedure [dbo].[usp_ListarPedidos]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


-- =============================================
-- LISTAR PEDIDOS
-- Solo muestra pedidos activos
-- =============================================

CREATE   PROCEDURE [dbo].[usp_ListarPedidos]
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        pe.IdPedido AS idPedido,
        pe.Mesa AS mesa,
        pe.IdPlato AS idPlato,
        p.Nombre AS plato,
        pe.Cantidad AS cantidad,
        p.Precio AS precioUnitario,
        p.Precio * pe.Cantidad AS importe,
        pe.Estado AS estado,
        pe.FechaHora AS fechaHora
    FROM dbo.Pedidos pe
    INNER JOIN dbo.Platos p
        ON p.IdPlato = pe.IdPlato
    WHERE pe.Activo = 1
    ORDER BY pe.FechaHora DESC;
END;
GO
/****** Object:  StoredProcedure [dbo].[usp_ListarPlatos]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
create   PROCEDURE [dbo].[usp_ListarPlatos]
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        IdPlato AS idPlato,
        Nombre  AS nombre,
        Precio  AS precio
    FROM dbo.Platos
    ORDER BY Nombre;
END;
GO
/****** Object:  StoredProcedure [dbo].[usp_TotalPorMesa]    Script Date: 23/8/2026 15:51:58 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO


-- =============================================
-- TOTAL POR MESA
-- Excluye los pedidos cancelados
-- =============================================

CREATE   PROCEDURE [dbo].[usp_TotalPorMesa]
    @Mesa INT
AS
BEGIN
    SET NOCOUNT ON;

    IF @Mesa <= 0
        THROW 50008, 'La mesa debe ser mayor a cero.', 1;

    SELECT
        @Mesa AS Mesa,
        ISNULL(SUM(p.Precio * pe.Cantidad), 0) AS Total
    FROM dbo.Pedidos pe
    INNER JOIN dbo.Platos p
        ON p.IdPlato = pe.IdPlato
    WHERE pe.Mesa = @Mesa
      AND pe.Activo = 1;
END;
GO
