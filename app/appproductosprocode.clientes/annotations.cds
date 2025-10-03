using appProductosProCodeSrv as service from '../../srv/service';
using from '../annotations';

annotate service.Clientes with @(
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : nombre,
            Label : 'Nombre',
        },
        {
            $Type : 'UI.DataField',
            Value : correo,
        },
        {
            $Type : 'UI.DataField',
            Value : puntosFidelidad,
        },
    ],
    UI.FieldGroup #Main : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : nombre,
                Label : 'Nombre',
            },
            {
                $Type : 'UI.DataField',
                Value : correo,
            },
            {
                $Type : 'UI.DataField',
                Value : puntosFidelidad,
            },
        ],
    },
);

